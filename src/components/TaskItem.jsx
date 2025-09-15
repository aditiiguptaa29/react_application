import React from 'react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg border">
      <div className="mt-1">
        <input type="checkbox" checked={task.completed} onChange={onToggle} />
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h4 className={`font-medium ${task.completed ? 'line-through text-slate-400' : ''}`}>{task.title}</h4>
          <Badge className="ml-2">{task.priority}</Badge>
        </div>
        {task.description && <p className={`text-sm mt-1 ${task.completed ? 'line-through text-slate-400' : 'text-slate-600'}`}>{task.description}</p>}
      </div>

      <div className="flex items-center gap-2">
        <Button className="bg-yellow-400 text-white" onClick={onToggle}>{task.completed ? 'Undo' : 'Done'}</Button>
        <Button className="bg-red-500 text-white" onClick={onDelete}>Delete</Button>
      </div>
    </div>
  );
}
