import PropTypes from "prop-types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";

function BarChartComponent({
  data,
  height = 300,
  layout = "horizontal",
  showGrid = true,
  barRadius = [10, 10, 0, 0],
}) {
  const tooltipStyle = {
    background: "#fff",
    border: "none",
    borderRadius: "10px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  };

  const isVertical = layout === "vertical";

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout={layout}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#eee" />}
        {isVertical ? (
          <>
            <XAxis type="number" stroke="#888" />
            <YAxis dataKey="name" type="category" stroke="#888" width={80} />
          </>
        ) : (
          <>
            <XAxis dataKey="name" stroke="#888" />
            <YAxis stroke="#888" />
          </>
        )}
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="value" radius={isVertical ? [0, 10, 10, 0] : barRadius}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

BarChartComponent.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      value: PropTypes.number.isRequired,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
  height: PropTypes.number,
  layout: PropTypes.oneOf(["horizontal", "vertical"]),
  showGrid: PropTypes.bool,
  barRadius: PropTypes.array,
};

export default BarChartComponent;
