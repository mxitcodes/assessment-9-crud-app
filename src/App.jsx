import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './index.css';

const App = () => {
  // Lifting state up: App component manages the central data
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);

  // Lifecycle (Hooks Way) - Initial Data Load
  useEffect(() => {
    // Simulate fetching initial data from an API
    const fetchInitialData = () => {
      setTimeout(() => {
        const mockData = [
          { id: 1, title: 'Learn React Hooks', description: 'Understand useState, useEffect, useRef.', tag: 'Study' },
          { id: 2, title: 'Build CRUD App', description: 'Complete Assessment 9 requirements.', tag: 'Project' }
        ];
        setTasks(mockData);
        setLoading(false);
      }, 1000); // Simulate network delay
    };

    fetchInitialData();
  }, []); // Empty dependency array means this runs once on mount

  // Create & Update handler
  const handleSaveTask = (task) => {
    if (editingTask) {
      // Update existing task
      setTasks(tasks.map(t => t.id === task.id ? task : t));
      setEditingTask(null);
    } else {
      // Create new task
      setTasks([task, ...tasks]);
    }
  };

  // Delete handler
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
    // If the user deletes the task they are currently editing, cancel the edit
    if (editingTask && editingTask.id === id) {
      setEditingTask(null);
    }
  };

  // Edit handler (prepares form for editing)
  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p>Manage your daily activities efficiently.</p>
      </header>

      <main>
        <TaskForm 
          onSave={handleSaveTask} 
          editingTask={editingTask} 
          onCancel={handleCancelEdit} 
        />
        
        {loading ? (
          <div className="empty-state">Loading initial tasks...</div>
        ) : (
          <TaskList 
            tasks={tasks} 
            onEdit={handleEditTask} 
            onDelete={handleDeleteTask} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
