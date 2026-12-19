'use client';

import { useState } from 'react';

const tasks = [
  { title: 'Biology practice', minutes: 20 },
  { title: 'Mathematics practice', minutes: 20 },
  { title: 'Mistake Notebook review', minutes: 15 },
];

export function PlannerDemo() {
  const [completed, setCompleted] = useState<string[]>([]);
  return <div className="space-y-4">
    <div className="flex items-center justify-between gap-2 text-sm font-semibold"><span>Today’s plan</span><span aria-live="polite">{completed.length} of {tasks.length} complete</span></div>
    <progress className="h-3 w-full accent-blue-600" max={tasks.length} value={completed.length} aria-label="Demo study tasks completed" />
    {tasks.map((task) => <label key={task.title} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border p-3 has-checked:bg-blue-50"><input type="checkbox" checked={completed.includes(task.title)} onChange={(event) => setCompleted((current) => event.target.checked ? [...current, task.title] : current.filter((title) => title !== task.title))} /><span className="flex-1 font-medium">{task.title}</span><span className="text-sm text-slate-600">{task.minutes} min</span></label>)}
  </div>;
}
