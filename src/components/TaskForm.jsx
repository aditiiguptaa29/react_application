import React, { useState } from 'react';
import { Button } from './ui/Button';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('low');

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title, description, priority });
    setTitle('');
    setDescription('');
    setPriority('low');
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="block text-sm text-slate-700">Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2" placeholder="Task title" />
      </div>

      <div>
        <label className="block text-sm text-slate-700">Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2" placeholder="Optional description" />
      </div>

      <div className="flex items-center gap-3">
        <div>
          <label className="block text-sm text-slate-700">Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className="mt-1 rounded-md border px-3 py-2">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="ml-auto">
          <Button type="submit" className="bg-green-600 text-white">Add Task</Button>
        </div>
      </div>
    </form>
  );
}
