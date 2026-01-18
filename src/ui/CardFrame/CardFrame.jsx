import PropTypes from "prop-types";
import "./CardFrame.css";
/**
 * CardFrame
 * Conteneur visuel réutilisable pour chaque section.
 */
export default function CardFrame({ children }) {
  return <div className="card-frame">{children}</div>;
}

CardFrame.propTypes = {
  children: PropTypes.node.isRequired,
};
