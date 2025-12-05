import { useEffect } from "react";
import Loader from "@/components/common/Loader";

import Navbar from "@/components/Navbar.jsx";
import {
  DashboardHeader,
  StatCard,
  ChartCard,
  AreaChartComponent,
  PieChartComponent,
  BarChartComponent,
  ActivityList,
  ProgressCircle,
} from "@/components/dashboard";
import "@/pages/Dashboard.css";

import useDashboardStore from "@/store/dashboardStore";

// Stats configuration
const STAT_CARDS_CONFIG = [
  {
    key: "total_projects",
    icon: "📁",
    label: "Total Projects",
    gradient: "gradient-purple",
  },
  {
    key: "total_tasks",
    icon: "✅",
    label: "Total Tasks",
    gradient: "gradient-blue",
  },
  {
    key: "completed_tasks",
    icon: "🎯",
    label: "Completed",
    gradient: "gradient-green",
  },
  {
    key: "pending_tasks",
    icon: "⏳",
    label: "Pending",
    gradient: "gradient-orange",
  },
  {
    key: "total_notes",
    icon: "📝",
    label: "Total Notes",
    gradient: "gradient-pink",
  },
  {
    key: "completion_rate",
    icon: "📈",
    label: "Completion Rate",
    gradient: "gradient-teal",
    suffix: "%",
  },
];

// Chart colors configuration
const CHART_COLORS = {
  tasks: "#667eea",
  notes: "#764ba2",
};

function Dashboard() {
  const { stats, loading, fetchStats } = useDashboardStore();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="dashboard-loading">
          <Loader message="Loading Dashboard..." size="large" />
        </div>
      </>
    );
  }

  // Prepare area chart data
  const areaChartAreas = [
    { dataKey: "tasks", color: CHART_COLORS.tasks, name: "Tasks" },
    { dataKey: "notes", color: CHART_COLORS.notes, name: "Notes" },
  ];

  // Prepare progress stats
  const progressStats = stats
    ? [
        { label: "Completed", value: stats.completed_tasks, type: "completed" },
        {
          label: "In Progress",
          value: stats.in_progress_tasks,
          type: "in-progress",
        },
        { label: "Pending", value: stats.pending_tasks, type: "pending" },
      ]
    : [];

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        {/* Header */}
        <DashboardHeader
          title="Dashboard Overview"
          subtitle="Welcome back! Here's what's happening with your projects."
          icon="📊"
          showDate={true}
        />

        {stats && (
          <>
            {/* Stats Cards */}
            <div className="stats-grid">
              {STAT_CARDS_CONFIG.map((config) => (
                <StatCard
                  key={config.key}
                  icon={config.icon}
                  value={`${stats[config.key]}${config.suffix || ""}`}
                  label={config.label}
                  gradient={config.gradient}
                />
              ))}
            </div>

            {/* Charts Row 1 */}
            <div className="charts-grid">
              <ChartCard title="Weekly Activity" icon="📈">
                <AreaChartComponent
                  data={stats.weekly_data}
                  areas={areaChartAreas}
                  height={300}
                />
              </ChartCard>

              <ChartCard title="Task Status" icon="🎯">
                <PieChartComponent
                  data={stats.task_status_data}
                  height={300}
                  innerRadius={60}
                  outerRadius={100}
                />
              </ChartCard>
            </div>

            {/* Charts Row 2 */}
            <div className="charts-grid">
              <ChartCard title="Task Priorities" icon="⚡">
                <BarChartComponent
                  data={stats.priority_data}
                  height={300}
                  layout="vertical"
                />
              </ChartCard>

              <ChartCard title="Project Status" icon="📊">
                <BarChartComponent
                  data={stats.project_status_data}
                  height={300}
                  layout="horizontal"
                />
              </ChartCard>
            </div>

            {/* Bottom Section */}
            <div className="bottom-grid">
              <ActivityList
                activities={stats.recent_activities}
                title="Recent Activities"
                icon="🕐"
                maxItems={5}
              />

              <ProgressCircle
                percentage={stats.completion_rate}
                title="Overall Progress"
                icon="🚀"
                stats={progressStats}
                gradientColors={["#667eea", "#764ba2"]}
              />
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Dashboard;
