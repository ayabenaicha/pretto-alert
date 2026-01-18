import PropTypes from "prop-types";
import "./Tag.css";
/**
 * Tag
 * Représente une ville sélectionnée, supprimable.
 */

export default function Tag({ label, onRemove }) {
  return (
    <div className="tag">
      <span>{label}</span>

      {onRemove && (
        <button
          type="button"
          className="tag__remove"
          onClick={onRemove}
        >
          ×
        </button>
      )}
    </div>
  );
}

Tag.propTypes = {
  label: PropTypes.string.isRequired,
  onRemove: PropTypes.func,
};
