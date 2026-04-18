import React from 'react';

function Filter({ filterStatus, setFilterStatus, getTasksCount }) {
  const filters = [
    { value: 'all', label: 'Все задачи', emoji: '📊' },
    { value: 'todo', label: 'To Do', emoji: '📋' },
    { value: 'inprogress', label: 'In Progress', emoji: '⏳' },
    { value: 'done', label: 'Done', emoji: '✅' }
  ];

  return (
    <div className="filter-container">
      <h2>🔍 Фильтр</h2>
      <div className="filter-buttons">
        {filters.map(filter => (
          <button
            key={filter.value}
            onClick={() => setFilterStatus(filter.value)}
            className={`filter-btn ${filterStatus === filter.value ? 'active' : ''}`}
          >
            {filter.emoji} {filter.label} ({getTasksCount(filter.value)})
          </button>
        ))}
      </div>
    </div>
  );
}

export default Filter;