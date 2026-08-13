function StatCard({ icon, title, value, description, variant }) {
  return (
    <div className="statCard">
      <div className={`statIcon ${variant}`}>
        {icon}
      </div>

      <span>{title}</span>

      <strong>{value}</strong>

      <small>{description}</small>
    </div>
  );
}

export default StatCard;