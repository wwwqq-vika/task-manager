import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filter from './components/Filter';
import CurrentDate from './components/CurrentDate';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      name: taskData.name,
      deadline: taskData.deadline,
      status: 'todo',
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
  };

  const updateTaskStatus = (id, newStatus) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status: newStatus } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const isOverdue = (deadline, status) => {
    if (status === 'done') return false;
    return new Date(deadline) < new Date().setHours(0, 0, 0, 0);
  };

  const filteredTasks = tasks.filter(task => {
    if (filterStatus === 'all') return true;
    return task.status === filterStatus;
  });

  const getTasksCount = (status) => {
    if (status === 'all') return tasks.length;
    return tasks.filter(task => task.status === status).length;
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📋 Менеджер Задач</h1>
        <CurrentDate />
      </header>

      <main className="app-main">
        <TaskForm onAddTask={addTask} />
        
        <Filter 
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          getTasksCount={getTasksCount}
        />

        <TaskList 
          tasks={filteredTasks}
          isOverdue={isOverdue}
          onUpdateStatus={updateTaskStatus}
          onDeleteTask={deleteTask}
        />
      </main>
    </div>
  );
}

export default App;