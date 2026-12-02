import { useContext } from "react";
import "./ClothesSection.css";
import ItemCard from "../ItemCard/ItemCard";
import CurrentUserContext from "../../contexts/CurrentUserContext";

export default function ClothesSection({
  clothingItems,
  handleCard,
  handleAddBtn,
  onCardLike,
}) {
  const currentUser = useContext(CurrentUserContext);

  const userItems = clothingItems.filter(
    (item) => currentUser && item.owner === currentUser._id,
  );

  return (
    <div className="clothes-section">
      <div className="clothes-section__row">
        <p className="clothes-section__title">Your items</p>
        <button
          className="clothes-section__add-btn"
          type="button"
          onClick={handleAddBtn}
        >
          + Add new
        </button>
      </div>
      <ul className="clothes-section__cards">
        {userItems.map((item) => (
          <ItemCard
            key={item._id}
            item={item}
            onCard={handleCard}
            onCardLike={onCardLike}
          />
        ))}
      </ul>
    </div>
  );
}
