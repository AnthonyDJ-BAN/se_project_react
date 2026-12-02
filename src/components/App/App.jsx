import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import "./App.css";
import { coordinates, APIkey } from "../../utils/constants";
import Header from "../Header/Header";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import ItemModal from "../ItemModal/ItemModal";
import RegisterModal from "../RegisterModal/RegisterModal";
import LoginModal from "../LoginModal/LoginModal";
import EditProfileModal from "../EditProfileModal/EditProfileModal";
import { getWeather, filterWeatherData } from "../../utils/weatherApi";
import CurrentTempUnitContext from "../../contexts/CurrentTempUnitContexts";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import AddItemModal from "../AddItemModal/AddItemModal";
import Profile from "../Profile/Profile";
import {
  getItems,
  addItem,
  removeItem,
  updateUser,
  addCardLike,
  removeCardLike,
} from "../../utils/api";
import { signup, signin, checkToken } from "../../utils/auth";

function ProtectedRoute({ isLoggedIn, isAuthChecking, children }) {
  if (isAuthChecking) {
    return null;
  }

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function App() {
  const navigate = useNavigate();

  const [weatherData, setWeatherData] = useState({
    type: "",
    temp: { F: 999, C: 999 },
    city: "",
  });

  const [clothingItems, setClothingItems] = useState([]);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({});
  const [currentTempUnit, setCurrentTempUnit] = useState("F");
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(() =>
    Boolean(localStorage.getItem("jwt")),
  );
  const [authError, setAuthError] = useState("");

  const handleToggleSwitchChange = () => {
    setCurrentTempUnit((prevUnit) => (prevUnit === "F" ? "C" : "F"));
  };

  const handleCard = (card) => {
    setActiveModal("preview");
    setSelectedCard(card);
  };

  const handleAddBtn = () => {
    setActiveModal("add-garment");
  };

  const handleOpenRegister = () => {
    setAuthError("");
    setActiveModal("register");
  };

  const handleOpenLogin = () => {
    setAuthError("");
    setActiveModal("login");
  };

  const handleOpenEditProfile = () => {
    setAuthError("");
    setActiveModal("edit-profile");
  };

  const closeActiveModal = () => {
    setAuthError("");
    setActiveModal("");
  };

  const handleLogin = ({ email, password }) => {
    if (!email || !password) {
      return;
    }

    setAuthError("");
    signin({ email, password })
      .then((res) => {
        if (res.token) {
          localStorage.setItem("jwt", res.token);
          return checkToken(res.token).then((userData) => {
            setCurrentUser(userData);
            setIsLoggedIn(true);
            closeActiveModal();
          });
        }
      })
      .catch((err) => {
        console.error(err);
        if (err.status === 401 || err.status === 400) {
          setAuthError("Email or password is incorrect");
        } else {
          setAuthError(err.message || "Unable to log in. Please try again.");
        }
      });
  };

  const handleRegister = ({ name, avatar, email, password }) => {
    setAuthError("");
    signup({ name, avatar, email, password })
      .then(() => {
        closeActiveModal();
        handleLogin({ email, password });
      })
      .catch((err) => {
        console.error(err);
        if (err.status === 409) {
          setAuthError("This email is already registered");
        } else if (err.status === 400) {
          setAuthError(err.message || "Please check all fields and try again");
        } else {
          setAuthError(err.message || "Registration failed. Please try again.");
        }
      });
  };

  const handleUpdateUser = ({ name, avatar }) => {
    const token = localStorage.getItem("jwt");
    setAuthError("");

    updateUser({ name, avatar }, token)
      .then((updatedUser) => {
        setCurrentUser(updatedUser);
        closeActiveModal();
      })
      .catch((err) => {
        console.error(err);
        setAuthError(
          err.message || "Could not update profile. Please check your inputs.",
        );
      });
  };

  const handleSignOut = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setCurrentUser(null);
    navigate("/");
  };

  const onAddItem = (inputValues) => {
    const token = localStorage.getItem("jwt");
    const newCardData = {
      name: inputValues.name,
      imageUrl: inputValues.imageUrl,
      weather: inputValues.weatherType,
    };

    addItem(newCardData, token)
      .then((res) => {
        const createdItem = res.data || res;
        setClothingItems((prevItems) => [createdItem, ...prevItems]);
        closeActiveModal();
      })
      .catch(console.error);
  };

  const handleCardLike = ({ id, isLiked }) => {
    const token = localStorage.getItem("jwt");

    !isLiked
      ? addCardLike(id, token)
          .then((res) => {
            const updatedCard = res.data || res;
            setClothingItems((cards) =>
              cards.map((item) => (item._id === id ? updatedCard : item)),
            );
          })
          .catch((err) => console.log(err))
      : removeCardLike(id, token)
          .then((res) => {
            const updatedCard = res.data || res;
            setClothingItems((cards) =>
              cards.map((item) => (item._id === id ? updatedCard : item)),
            );
          })
          .catch((err) => console.log(err));
  };

  useEffect(() => {
    if (!activeModal) return;

    const handleEscClose = (e) => {
      if (e.key === "Escape") {
        closeActiveModal();
      }
    };

    document.addEventListener("keydown", handleEscClose);

    return () => {
      document.removeEventListener("keydown", handleEscClose);
    };
  }, [activeModal]);

  useEffect(() => {
    getWeather(coordinates, APIkey)
      .then((data) => {
        const filteredData = filterWeatherData(data);
        setWeatherData(filteredData);
      })
      .catch(console.error);

    getItems()
      .then((data) => {
        const items = Array.isArray(data) ? data : data.data || [];
        setClothingItems([...items].reverse());
      })
      .catch(console.error);

    const token = localStorage.getItem("jwt");
    if (!token) {
      setIsAuthChecking(false);
      return;
    }

    checkToken(token)
      .then((userData) => {
        setCurrentUser(userData);
        setIsLoggedIn(true);
      })
      .catch((err) => {
        console.error(err);
        localStorage.removeItem("jwt");
        setIsLoggedIn(false);
      })
      .finally(() => {
        setIsAuthChecking(false);
      });
  }, []);

  const handleCardDelete = (card) => {
    const token = localStorage.getItem("jwt");
    const id = card._id;

    removeItem(id, token)
      .then(() => {
        setClothingItems((items) => items.filter((item) => item._id !== id));
        closeActiveModal();
      })
      .catch(console.error);
  };

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <CurrentTempUnitContext.Provider
        value={{ currentTempUnit, handleToggleSwitchChange }}
      >
        <div className="page">
          <div className="page__content">
            <Header
              handleAddBtn={handleAddBtn}
              weatherData={weatherData}
              isLoggedIn={isLoggedIn}
              onOpenRegister={handleOpenRegister}
              onOpenLogin={handleOpenLogin}
            />
            <Routes>
              <Route
                path="/"
                element={
                  <Main
                    weatherData={weatherData}
                    handleCard={handleCard}
                    clothingItems={clothingItems}
                    onCardLike={handleCardLike}
                  />
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute
                    isLoggedIn={isLoggedIn}
                    isAuthChecking={isAuthChecking}
                  >
                    <Profile
                      handleCard={handleCard}
                      clothingItems={clothingItems}
                      handleAddBtn={handleAddBtn}
                      onEditProfile={handleOpenEditProfile}
                      onSignOut={handleSignOut}
                      onCardLike={handleCardLike}
                    />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <Footer />
          </div>
          <RegisterModal
            isOpen={activeModal === "register"}
            onRegister={handleRegister}
            handleClose={closeActiveModal}
            errorMessage={authError}
            onClearError={() => setAuthError("")}
            onSwitchToLogin={handleOpenLogin}
          />
          <LoginModal
            isOpen={activeModal === "login"}
            onLogin={handleLogin}
            handleClose={closeActiveModal}
            errorMessage={authError}
            onClearError={() => setAuthError("")}
            onSwitchToRegister={handleOpenRegister}
          />
          <EditProfileModal
            isOpen={activeModal === "edit-profile"}
            onUpdateUser={handleUpdateUser}
            handleClose={closeActiveModal}
            errorMessage={authError}
            onClearError={() => setAuthError("")}
          />
          <AddItemModal
            isOpen={activeModal === "add-garment"}
            handleClose={closeActiveModal}
            onAddItem={onAddItem}
          />
          <ItemModal
            activeModal={activeModal}
            card={selectedCard}
            handleClose={closeActiveModal}
            handleDelete={handleCardDelete}
          />
        </div>
      </CurrentTempUnitContext.Provider>
    </CurrentUserContext.Provider>
  );
}

export default App;
