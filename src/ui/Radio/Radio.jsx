import PropTypes from "prop-types";
import "./Radio.css";
/**
 * Radio
 * Composant radio personnalisé.
 * Gère l'affichage et l'état sélectionné via des props contrôlées.
 *
 * - Le style visuel est entièrement custom (CSS)
 * - L'input natif est conservé pour l'accessibilité
 * - La sélection est pilotée par le parent via `checked`
 */
export default function Radio({ id, name, label, checked = false, onChange }) {
  return (
    <label className="radio" htmlFor={id}>
      <input
        id={id}
        type="radio"
        name={name}
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked, e)}
        className="radio__input"
      />

      <span className="radio__circle" aria-hidden="true">
        <span className="radio__dot" />
      </span>

      <span className="radio__label">{label}</span>
    </label>
  );
}

Radio.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  checked: PropTypes.bool,
  onChange: PropTypes.func, 
};
