import { useEffect } from "react";
import { useForm } from "../../hooks/useForm";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const RegisterModal = ({
  isOpen,
  onRegister,
  handleClose,
  errorMessage,
  onClearError,
  onSwitchToLogin,
}) => {
  const defaultValues = {
    email: "",
    password: "",
    name: "",
    avatar: "",
  };

  const { values, handleChange, setValues } = useForm(defaultValues);

  useEffect(() => {
    if (isOpen) {
      setValues(defaultValues);
    }
  }, [isOpen]);

  const handleInputChange = (evt) => {
    if (errorMessage && onClearError) {
      onClearError();
    }
    handleChange(evt);
  };

  function handleSubmit(evt) {
    evt.preventDefault();
    onRegister(values);
  }

  const isFormInvalid =
    !values.email.trim() ||
    !values.password.trim() ||
    !values.name.trim() ||
    !values.avatar.trim();

  return (
    <ModalWithForm
      title="Sign up"
      name="register"
      buttonText="Sign up"
      isOpen={isOpen}
      handleClose={handleClose}
      onSubmit={handleSubmit}
      switchButtonText="or Log In"
      onSwitchModal={onSwitchToLogin}
      isDisabled={isFormInvalid}
    >
      <label
        htmlFor="register-email"
        className={`modal__label ${
          errorMessage ? "modal__label_type_error" : ""
        }`}
      >
        Email*
        <input
          type="email"
          name="email"
          id="register-email"
          className={`modal__input ${
            errorMessage ? "modal__input_type_error" : ""
          }`}
          placeholder="Email"
          required
          value={values.email}
          onChange={handleInputChange}
        />
      </label>
      <label htmlFor="register-password" className="modal__label">
        Password*
        <input
          type="password"
          name="password"
          id="register-password"
          className="modal__input"
          placeholder="Password"
          required
          value={values.password}
          onChange={handleInputChange}
        />
      </label>
      <label htmlFor="register-name" className="modal__label">
        Name*
        <input
          type="text"
          name="name"
          id="register-name"
          className="modal__input"
          placeholder="Name"
          required
          minLength={1}
          maxLength={30}
          value={values.name}
          onChange={handleInputChange}
        />
      </label>
      <label htmlFor="register-avatar" className="modal__label">
        Avatar URL*
        <input
          type="url"
          name="avatar"
          id="register-avatar"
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

export default RegisterModal;
