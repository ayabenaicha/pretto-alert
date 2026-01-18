import PropTypes from "prop-types";
import "./PageWrapper.css";

/**
 * PageWrapper
 * Structure globale de la page (fond blanc, centrage horizontal)
 */
export default function PageWrapper({ children }) {
  return <main className="page-wrapper">{children}</main>;
}

PageWrapper.propTypes = {
  children: PropTypes.node.isRequired,
};
