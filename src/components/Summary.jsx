import "./Summary.css";

export const Summary = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "Completed").length;
  const pending = tasks.filter(t => t.status === "Pending").length;
  const progress = tasks.filter(t => t.status === "In Progress").length;

  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="summary-container">

      <div className="summary-card total">
        <p>Total Tasks</p>
        <h2>{total}</h2>
      </div>

      <div className="summary-card completed">
        <p>Completed</p>
        <h2>{completed}</h2>
      </div>

      <div className="summary-card pending">
        <p>Pending</p>
        <h2>{pending}</h2>
      </div>

      <div className="summary-card progress">
        <p>In Progress</p>
        <h2>{progress}</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="progress-text">{percent}% Done</span>
      </div>

    </div>
  );
};
