import PropTypes from "prop-types";
import "./Checkbox.css";

export default function Checkbox({ id, label, checked = false, onChange }) {
  return (
    <label className="checkbox" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked, e)}
        className="checkbox__input"
      />

      <span className="checkbox__box" aria-hidden="true">
        {checked && (
          <svg width="14" height="11" viewBox="0 0 14 11">
            <path d="M1 6L5 10L13 1" stroke="white" strokeWidth="2" fill="none" />
          </svg>
        )}
      </span>

      <span className="checkbox__label">{label}</span>
    </label>
  );
}

Checkbox.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  checked: PropTypes.bool,
  onChange: PropTypes.func, // (nextChecked, event) => void
};
