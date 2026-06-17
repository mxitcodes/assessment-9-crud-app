import React, { useState, useEffect, useRef } from 'react';
import Input from './UI/Input';
import Button from './UI/Button';

const TaskForm = ({ onSave, editingTask, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  // Uncontrolled input for a tag
  const tagInputRef = useRef(null);
  // Ref for initial focus on title
  const titleInputRef = useRef(null);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || '');
      if (tagInputRef.current) {
        tagInputRef.current.value = editingTask.tag || '';
      }
    } else {
      setTitle('');
      setDescription('');
      if (tagInputRef.current) {
        tagInputRef.current.value = '';
      }
    }
    // Focus the title input when form appears or editing starts
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Getting the value from the uncontrolled input using useRef
    const tagValue = tagInputRef.current ? tagInputRef.current.value : '';
    
    if (!title.trim()) return;

    onSave({
      id: editingTask ? editingTask.id : Date.now(),
      title: title.trim(),
      description: description.trim(),
      tag: tagValue.trim()
    });

    // Reset form if not editing (handled by parent when editingTask becomes null)
    if (!editingTask) {
      setTitle('');
      setDescription('');
      if (tagInputRef.current) {
        tagInputRef.current.value = '';
      }
      titleInputRef.current.focus();
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <Input
        ref={titleInputRef}
        id="task-title"
        label="Task Title (Controlled)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        required={true}
      />
      <Input
        id="task-desc"
        label="Description (Controlled)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add details..."
      />
      
      {/* Uncontrolled Input Demonstration */}
      <Input
        ref={tagInputRef}
        id="task-tag"
        label="Tag (Uncontrolled with useRef)"
        placeholder="e.g. Work, Urgent"
      />

      <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
        <Button type="submit" variant="primary">
          {editingTask ? 'Update Task' : 'Add Task'}
        </Button>
        {editingTask && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel Edit
          </Button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
