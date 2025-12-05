import PropTypes from "prop-types";

function StatCard({
  icon,
  value,
  label,
  gradient = "gradient-purple",
  trend = null,
  trendDirection = "up",
}) {
  return (
    <div className={`stat-card ${gradient}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <h3>{value}</h3>
        <p>{label}</p>
        {trend && (
          <span className={`stat-trend trend-${trendDirection}`}>
            {trendDirection === "up" ? "↑" : "↓"} {trend}
          </span>
        )}
      </div>
      <div className="stat-decoration"></div>
    </div>
  );
}

StatCard.propTypes = {
  icon: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  label: PropTypes.string.isRequired,
  gradient: PropTypes.string,
  trend: PropTypes.string,
  trendDirection: PropTypes.oneOf(["up", "down"]),
};

export default StatCard;
