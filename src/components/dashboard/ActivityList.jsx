import PropTypes from "prop-types";

function ActivityItem({ activity }) {
  const getIcon = (type) => {
    const icons = {
      task: "✅",
      note: "📝",
      project: "📁",
    };
    return icons[type] || "📌";
  };

  return (
    <div className="activity-item">
      <div className={`activity-icon ${activity.status}`}>
        {getIcon(activity.type)}
      </div>
      <div className="activity-content">
        <p className="activity-title">{activity.title}</p>
        <span className="activity-date">{activity.date}</span>
      </div>
      <span className={`activity-badge ${activity.status}`}>
        {activity.status.replace("_", " ")}
      </span>
    </div>
  );
}

function ActivityList({
  activities = [],
  title = "Recent Activities",
  icon = "🕐",
  emptyMessage = "No recent activities",
  emptyIcon = "📭",
  maxItems = 5,
}) {
  const displayActivities = activities.slice(0, maxItems);

  return (
    <div className="activities-card">
      <h3>
        {icon} {title}
      </h3>
      <div className="activities-list">
        {displayActivities.length > 0 ? (
          displayActivities.map((activity, index) => (
            <ActivityItem key={index} activity={activity} />
          ))
        ) : (
          <div className="no-activities">
            <span>{emptyIcon}</span>
            <p>{emptyMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
}

ActivityItem.propTypes = {
  activity: PropTypes.shape({
    type: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
  }).isRequired,
};

ActivityList.propTypes = {
  activities: PropTypes.array,
  title: PropTypes.string,
  icon: PropTypes.string,
  emptyMessage: PropTypes.string,
  emptyIcon: PropTypes.string,
  maxItems: PropTypes.number,
};

export default ActivityList;
