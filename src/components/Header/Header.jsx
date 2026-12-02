import { useContext } from "react";
import "./Header.css";
import logo from "../../assets/wtwr.svg";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import { Link, NavLink } from "react-router-dom";

function Header({
  handleAddBtn,
  weatherData,
  isLoggedIn,
  onOpenRegister,
  onOpenLogin,
}) {
  const currentUser = useContext(CurrentUserContext);

  if (!weatherData) return null;

  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });

  const username = currentUser?.name || "User";
  const avatar = currentUser?.avatar || "";

  return (
    <header className="header">
      <Link to="/" className="header__logo-link">
        <img className="header__logo" alt="WTWR logo" src={logo} />
      </Link>

      <p className="header__meta">
        {currentDate}, {weatherData.city}
      </p>

      <div className="header__user-container">
        <ToggleSwitch />

        {isLoggedIn ? (
          <>
            <button
              onClick={handleAddBtn}
              type="button"
              className="header__add-clothes-btn"
            >
              + Add Clothes
            </button>

            <NavLink to="/profile" className="header__user-link">
              <p className="header__username">{username}</p>
              {avatar ? (
                <img src={avatar} alt={username} className="header__avatar" />
              ) : (
                <span className="header__avatar header__avatar_none">
                  {username?.toUpperCase()[0] || ""}
                </span>
              )}
            </NavLink>
          </>
        ) : (
          <div className="header__auth-btns">
            <button
              type="button"
              onClick={onOpenRegister}
              className="header__register-btn"
            >
              Sign up
            </button>
            <button
              type="button"
              onClick={onOpenLogin}
              className="header__login-btn"
            >
              Log in
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
