import PropTypes from "prop-types";
import "./SectionTitle.css";
/**
 * SectionTitle
 * Titre de section cohérent avec la maquette.
 */

export default function SectionTitle({ children }) {
  return <h2 className="section-title">{children}</h2>;
}

SectionTitle.propTypes = {
  children: PropTypes.node.isRequired,
};
