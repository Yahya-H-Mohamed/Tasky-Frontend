import '../styles/TaskCard.css';

function TaskCard({ task }) {
  const statusLabels = {
    todo: 'To Do',
    in_progress: 'In Progress',
    completed: 'Completed',
  };

  return (
    <article className="task-card">
      <div className="task-card-heading">
        <h2>{task.title}</h2>

        {task.is_overdue && (
          <span className="overdue-label">Overdue</span>
        )}
      </div>

      <p className="task-description">
        {task.description || 'No description provided.'}
      </p>

      <div className="task-information">
        <p>
          <strong>Priority:</strong>{' '}
          <span className={`priority-${task.priority}`}>
            {task.priority}
          </span>
        </p>

        <p>
          <strong>Category:</strong>{' '}
          <span className="task-category">{task.category}</span>
        </p>

        <p>
          <strong>Status:</strong> {statusLabels[task.status]}
        </p>

        <p>
          <strong>Due date:</strong> {task.due_date}
        </p>
      </div>
    </article>
  );
}

export default TaskCard;