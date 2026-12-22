export default function StatCard({
  title,
  value,
  description,
  icon,
  color = "teal",
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-title">
          {title}
        </span>

        <div className={`stat-icon ${color}`}>
          {icon}
        </div>
      </div>

      <h3 className="stat-card-value">
        {value}
      </h3>

      <p className="stat-card-description">
        {description}
      </p>
    </div>
  );
}