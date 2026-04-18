import React from 'react';

function TaskItem({ task, isOverdue, onUpdateStatus, onDeleteTask }) {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ru-RU', options);
  };

  const getStatusText = (status) => {
    const statusMap = {
      'todo': '📋 To Do',
      'inprogress': '⏳ In Progress',
      'done': '✅ Done'
    };
    return statusMap[status] || status;
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status}`;
  };

  return (
    <div className={`task-item ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-header">
        <h3 className="task-name">{task.name}</h3>
        <span className={getStatusClass(task.status)}>
          {getStatusText(task.status)}
        </span>
      </div>

      <div className="task-info">
        <div className="task-deadline">
          <strong>📅 Дедлайн:</strong> {formatDate(task.deadline)}
          {isOverdue && <span className="overdue-badge">⚠️ Просрочено!</span>}
        </div>
        <div className="task-created">
          <small>Создано: {formatDate(task.createdAt)}</small>
        </div>
      </div>

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onUpdateStatus(task.id, e.target.value)}
          className="status-select"
        >
          <option value="todo">📋 To Do</option>
          <option value="inprogress">⏳ In Progress</option>
          <option value="done">✅ Done</option>
        </select>

        <button
          onClick={() => onDeleteTask(task.id)}
          className="delete-btn"
        >
          🗑️ Удалить
        </button>
      </div>
    </div>
  );
}

export default TaskItem;