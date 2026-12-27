import Icon from "./Icon";

export function Skeletons({ count = 6 }) {
  return (
    <div
      className="crop-grid"
      aria-label="Loading mandi prices"
      aria-busy="true"
    >
      {Array.from({ length: count }, (_, index) => (
        <div className="crop-card skeleton-card" key={index} aria-hidden="true">
          <div className="skeleton line short" />
          <div className="skeleton line" />
          <div className="skeleton line price" />
          <div className="skeleton range" />
          <div className="skeleton line" />
        </div>
      ))}
    </div>
  );
}

export function Feedback({
  icon = "crops",
  title,
  description,
  action,
  actionLabel = "Try again",
  error = false,
}) {
  return (
    <div
      className={`feedback ${error ? "feedback-error" : ""}`}
      role={error ? "alert" : "status"}
    >
      <span className="feedback-icon">
        <Icon name={error ? "alert" : icon} size={26} />
      </span>

      <h2>{title}</h2>

      {description && <p>{description}</p>}

      {action && (
        <button className="button button-primary" onClick={action}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
