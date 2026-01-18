import PropTypes from "prop-types";
import "./PrimaryButton.css";
/**
 * PrimaryButton
 * Bouton principal de l’interface.
 */

export default function PrimaryButton({ children, onClick, type = "button" }) {
  return (
    <button type={type} className="primary-button" onClick={onClick}>
      {children}
    </button>
  );
}

PrimaryButton.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(["button", "submit"]),
};
