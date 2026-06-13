const DashboardCard = ({ label, value, type, icon, active }) => {
  const isResponseRate = type === 'response-rate';
  const displayValue = isResponseRate ? `${value}%` : value;

  return (
    <div className={`stats-card glass ${type} ${active ? 'active-card' : ''}`}>
      <div className="stats-label">{label}</div>
      <div className="stats-value">{displayValue}</div>
      <div className="stats-icon-bg">{icon}</div>
    </div>
  );
};

export default DashboardCard;
