import PropTypes from "prop-types";

function ChartCard({ title, icon = "📊", children, className = "" }) {
  return (
    <div className={`chart-card ${className}`}>
      <h3>
        {icon} {title}
      </h3>
      <div className="chart-content">{children}</div>
    </div>
  );
}

ChartCard.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.string,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default ChartCard;
