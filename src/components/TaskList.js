import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, isOverdue, onUpdateStatus, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 Задач нет. Добавьте первую задачу!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2>📝 Список задач ({tasks.length})</h2>
      <div className="tasks-container">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            isOverdue={isOverdue(task.deadline, task.status)}
            onUpdateStatus={onUpdateStatus}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;