import React from 'react';
import Button from './UI/Button';

const TaskItem = ({ task, onEdit, onDelete }) => {
  return (
    <div className="task-item">
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-desc">{task.description}</p>}
        {task.tag && <span className="task-tag">#{task.tag}</span>}
      </div>
      <div className="task-actions">
        <Button variant="secondary" onClick={() => onEdit(task)}>Edit</Button>
        <Button variant="danger" onClick={() => onDelete(task.id)}>Delete</Button>
      </div>
    </div>
  );
};

export default TaskItem;
