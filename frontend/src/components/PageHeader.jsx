import Icon from "./Icon";

export default function PageHeader({ title, description, children }) {
  return (
    <section className="page-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {children && <div className="page-header-actions">{children}</div>}
    </section>
  );
}

export function RefreshButton({ onClick, loading }) {
  return (
    <button
      className="button button-secondary"
      onClick={onClick}
      disabled={loading}
    >
      <Icon name="refresh" size={17} className={loading ? "spinning" : ""} />

      {loading ? "Refreshing" : "Refresh data"}
    </button>
  );
}

export function StatCard({ icon, label, value, detail }) {
  return (
    <div className="market-stat-card">
      <div className="stat-top">
        <span>{label}</span>

        <span className="stat-icon">
          <Icon name={icon} size={20} />
        </span>
      </div>

      <strong className="stat-value">{value}</strong>
      <p>{detail}</p>
    </div>
  );
}
