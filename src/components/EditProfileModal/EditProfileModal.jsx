import { useContext, useEffect } from "react";
import { useForm } from "../../hooks/useForm";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const EditProfileModal = ({
  isOpen,
  onUpdateUser,
  handleClose,
  errorMessage,
  onClearError,
}) => {
  const currentUser = useContext(CurrentUserContext);

  const defaultValues = {
    name: "",
    avatar: "",
  };

  const { values, handleChange, setValues } = useForm(defaultValues);

  useEffect(() => {
    if (isOpen && currentUser) {
      setValues({
        name: currentUser.name || "",
        avatar: currentUser.avatar || "",
      });
    }
  }, [isOpen, currentUser]);

  const handleInputChange = (evt) => {
    if (errorMessage && onClearError) {
      onClearError();
    }
    handleChange(evt);
  };

  function handleSubmit(evt) {
    evt.preventDefault();
    onUpdateUser(values);
  }

  return (
    <ModalWithForm
      title="Change profile data"
      name="edit-profile"
      buttonText="Save changes"
      isOpen={isOpen}
      handleClose={handleClose}
      onSubmit={handleSubmit}
    >
      <label htmlFor="edit-profile-name" className="modal__label">
        Name*
        <input
          type="text"
          name="name"
          id="edit-profile-name"
          className="modal__input"
          placeholder="Name"
          required
          minLength={1}
          maxLength={30}
          value={values.name}
          onChange={handleInputChange}
        />
      </label>
      <label htmlFor="edit-profile-avatar" className="modal__label">
        Avatar*
        <input
          type="url"
          name="avatar"
          id="edit-profile-avatar"
          className="modal__input"
          placeholder="Avatar URL"
          required
          value={values.avatar}
          onChange={handleInputChange}
        />
      </label>
      {errorMessage && <span className="modal__error">{errorMessage}</span>}
    </ModalWithForm>
  );
};

export default EditProfileModal;
