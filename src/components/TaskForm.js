import React, { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [taskName, setTaskName] = useState('');
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!taskName.trim()) {
      setError('Введите название задачи');
      return;
    }
    if (!deadline) {
      setError('Выберите дедлайн');
      return;
    }

    onAddTask({ name: taskName.trim(), deadline });
    setTaskName('');
    setDeadline('');
    setError('');
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="task-form-container">
      <h2>➕ Добавить задачу</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label htmlFor="taskName">Название задачи:</label>
          <input
            type="text"
            id="taskName"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="Введите название задачи..."
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="deadline">Дедлайн:</label>
          <input
            type="date"
            id="deadline"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            min={getTodayDate()}
            className="form-input"
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="submit-btn">
          Добавить задачу
        </button>
      </form>
    </div>
  );
}

export default TaskForm;