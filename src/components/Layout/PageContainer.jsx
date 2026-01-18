import PropTypes from "prop-types";
import "./PageContainer.css";

/**
 * PageContainer
 * Conteneur principal centré (formulaire)
 */
export default function PageContainer({ children }) {
  return <section className="page-container">{children}</section>;
}

PageContainer.propTypes = {
  children: PropTypes.node.isRequired,
};
