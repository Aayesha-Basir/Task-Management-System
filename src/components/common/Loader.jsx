import PropTypes from "prop-types";

function Loader({ message = "Loading...", size = "medium" }) {
  const sizeClasses = {
    small: "loader-sm",
    medium: "loader-md",
    large: "loader-lg",
  };

  return (
    <div className="loader-container">
      <div className={`loader ${sizeClasses[size]}`}></div>
      {message && <p className="loader-message">{message}</p>}
    </div>
  );
}

Loader.propTypes = {
  message: PropTypes.string,
  size: PropTypes.oneOf(["small", "medium", "large"]),
};

export default Loader;
