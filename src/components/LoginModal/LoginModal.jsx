import { useEffect } from "react";
import { useForm } from "../../hooks/useForm";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const LoginModal = ({
  isOpen,
  onLogin,
  handleClose,
  errorMessage,
  onClearError,
  onSwitchToRegister,
}) => {
  const defaultValues = {
    email: "",
    password: "",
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
    onLogin(values);
  }

  const isFormInvalid = !values.email.trim() || !values.password.trim();

  return (
    <ModalWithForm
      title="Log in"
      name="login"
      buttonText="Log in"
      isOpen={isOpen}
      handleClose={handleClose}
      onSubmit={handleSubmit}
      switchButtonText="or Sign Up"
      onSwitchModal={onSwitchToRegister}
      isDisabled={isFormInvalid}
    >
      <label htmlFor="login-email" className="modal__label">
        Email*
        <input
          type="email"
          name="email"
          id="login-email"
          className="modal__input"
          placeholder="Email"
          required
          value={values.email}
          onChange={handleInputChange}
        />
      </label>
      <label
        htmlFor="login-password"
        className={`modal__label ${
          errorMessage ? "modal__label_type_error" : ""
        }`}
      >
        Password*
        <input
          type="password"
          name="password"
          id="login-password"
          className={`modal__input ${
            errorMessage ? "modal__input_type_error" : ""
          }`}
          placeholder="Password"
          required
          value={values.password}
          onChange={handleInputChange}
        />
      </label>
      {errorMessage && <span className="modal__error">{errorMessage}</span>}
    </ModalWithForm>
  );
};

export default LoginModal;
