import SideBar from "../SideBar/SideBar";
import ClothesSection from "../ClothesSection/ClothesSection";
import "./Profile.css";

export default function Profile({
  clothingItems,
  handleCard,
  handleAddBtn,
  onEditProfile,
  onSignOut,
  onCardLike,
}) {
  return (
    <section className="profile">
      <SideBar onEditProfile={onEditProfile} onSignOut={onSignOut} />
      <ClothesSection
        handleCard={handleCard}
        clothingItems={clothingItems}
        handleAddBtn={handleAddBtn}
        onCardLike={onCardLike}
      />
    </section>
  );
}
