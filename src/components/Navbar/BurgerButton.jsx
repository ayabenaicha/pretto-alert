import "./Navbar.css";

/**
 * BurgerButton
 * Bouton menu affiché uniquement sur mobile.
 */
export default function BurgerButton() {
  return (
    <button
      className="burger-button"
      type="button"
      aria-label="Menu"
    >
      <span />
      <span />
      <span />
    </button>
  );
}
