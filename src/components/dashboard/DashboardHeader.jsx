import PropTypes from "prop-types";

function DashboardHeader({
  title = "Dashboard Overview",
  subtitle = "Welcome back! Here's what's happening.",
  icon = "📊",
  showDate = true,
}) {
  const formatDate = () => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="dashboard-header">
      <div className="header-content">
        <h1>
          {icon} {title}
        </h1>
        <p>{subtitle}</p>
      </div>
      {showDate && <div className="header-date">{formatDate()}</div>}
    </div>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  icon: PropTypes.string,
  showDate: PropTypes.bool,
};

export default DashboardHeader;
