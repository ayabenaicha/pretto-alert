import PropTypes from "prop-types";
import "./InlineLink.css";
/**
 * InlineLink
 * Bouton texte utilisé pour des actions secondaires.
 */
export default function InlineLink({ children, onClick }) {
  return (
    <button type="button" className="inline-link" onClick={onClick}>
      {children}
    </button>
  );
}

InlineLink.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
};
