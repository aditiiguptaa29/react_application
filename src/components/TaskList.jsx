import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks || tasks.length === 0) {
    return <div className="text-slate-500">No tasks to show.</div>;
  }

  return (
    <div className="space-y-2">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onToggle={() => onToggle(t.id)} onDelete={() => onDelete(t.id)} />
      ))}
    </div>
  );
}
