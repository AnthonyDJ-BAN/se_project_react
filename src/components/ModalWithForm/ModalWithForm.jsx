import "./ModalWithForm.css";
import closeIcon from "../../assets/close-btn.svg";

const ModalWithForm = ({
  children,
  buttonText,
  title,
  name,
  isOpen,
  handleClose,
  onSubmit,
  switchButtonText,
  onSwitchModal,
  isDisabled = false,
}) => (
  <div className={`modal ${isOpen ? "modal__opened" : ""}`}>
    <div className="modal__content">
      <h2 className="modal__title">{title}</h2>
      <button onClick={handleClose} type="button" className="modal__close">
        <img src={closeIcon} alt="Close modal" className="modal__close-icon" />
      </button>
      <form onSubmit={onSubmit} name={name} className="modal__form">
        {children}
        <div className="modal__submit-btns">
          <button type="submit" className="modal__submit" disabled={isDisabled}>
            {buttonText}
          </button>
          {switchButtonText && onSwitchModal && (
            <button
              type="button"
              className="modal__switch-btn"
              onClick={onSwitchModal}
            >
              {switchButtonText}
            </button>
          )}
        </div>
      </form>
    </div>
  </div>
);

export default ModalWithForm;
