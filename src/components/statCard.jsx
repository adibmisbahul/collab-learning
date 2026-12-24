const StatCard = ({ title, value, note }) => {
  return (
    <article className="dashboard-stat-card">
        <p className="dashboard-stat-title">{title}</p>
        <h2 className="dashboard-stat-value">{value}</h2>
        <span className="dashboard-stat-note">{note}</span>
    </article>
  );
};

export default StatCard;