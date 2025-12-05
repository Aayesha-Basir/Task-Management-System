import PropTypes from "prop-types";

function Card({ children, className = "", hover = true, padding = true }) {
  return (
    <div
      className={`card ${hover ? "card-hover" : ""} ${
        padding ? "card-padding" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hover: PropTypes.bool,
  padding: PropTypes.bool,
};

export default Card;
