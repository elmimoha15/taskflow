'use client';

import { useState } from 'react';
import TaskNotes from './TaskNotes';

export interface Task {
  id: string;
  title: string;
  done: boolean;
  note: string;
}

export default function TaskList({ initial }: { initial: Task[] }) {
  const [tasks, setTasks] = useState<Task[]>(initial);
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) =>
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));

  return (
    <ul className="divide-y divide-gray-100">
      {tasks.map((task) => (
        <li key={task.id} className="py-3">
          <div className="flex items-center gap-3">
            <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} />
            <button className={task.done ? 'line-through text-gray-400' : ''} onClick={() => setOpenId(openId === task.id ? null : task.id)}>
              {task.title}
            </button>
          </div>
          {openId === task.id && <TaskNotes note={task.note} />}
        </li>
      ))}
    </ul>
  );
}
