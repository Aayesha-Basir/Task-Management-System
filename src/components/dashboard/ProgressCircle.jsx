import PropTypes from "prop-types";

function ProgressCircle({
  percentage = 0,
  title = "Progress",
  icon = "🚀",
  stats = [],
  size = 200,
  strokeWidth = 10,
  gradientColors = ["#667eea", "#764ba2"],
}) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = `${
    (percentage / 100) * circumference
  } ${circumference}`;

  return (
    <div className="progress-card">
      <h3>
        {icon} {title}
      </h3>
      <div className="progress-circle" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100">
          {/* Background Circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#e0e0e0"
            strokeWidth={strokeWidth}
          />
          {/* Progress Circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            className="progress-circle-animated"
          />
          {/* Gradient Definition */}
          <defs>
            <linearGradient
              id="progressGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor={gradientColors[0]} />
              <stop offset="100%" stopColor={gradientColors[1]} />
            </linearGradient>
          </defs>
        </svg>
        <div className="progress-text">
          <span className="progress-value">{percentage}%</span>
          <span className="progress-label">Complete</span>
        </div>
      </div>
      {stats.length > 0 && (
        <div className="progress-stats">
          {stats.map((stat, index) => (
            <div key={index} className="progress-stat">
              <span className={`dot ${stat.type}`}></span>
              <span>
                {stat.label}: {stat.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

ProgressCircle.propTypes = {
  percentage: PropTypes.number,
  title: PropTypes.string,
  icon: PropTypes.string,
  stats: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
      type: PropTypes.string.isRequired,
    })
  ),
  size: PropTypes.number,
  strokeWidth: PropTypes.number,
  gradientColors: PropTypes.arrayOf(PropTypes.string),
};

export default ProgressCircle;
