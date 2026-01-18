import "./Navbar.css";
import NavbarLogo from "./NavbarLogo";
import BurgerButton from "./BurgerButton";

/**
 * Navbar
 * Barre de navigation principale.
 * Desktop-first, responsive mobile.
 */
export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__container">
        <NavbarLogo />

        <div className="navbar__actions">
          <BurgerButton />
        </div>
      </div>
    </nav>
  );
}
