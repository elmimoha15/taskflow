import TaskList, { type Task } from '@/components/TaskList';

// Demo data. In the real app these come from Supabase (see app/api/tasks/route.ts).
const DEMO: Task[] = [
  { id: '1', title: 'Design the onboarding flow', done: false, note: '<p>Start with the empty state.</p>' },
  { id: '2', title: 'Set up billing', done: true, note: '<p>Stripe checkout wired up.</p>' },
  { id: '3', title: 'Invite the team', done: false, note: '<p>Send invites to the 3 designers.</p>' },
];

export default function TasksPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Your tasks</h1>
      <p className="mt-1 text-sm text-gray-500">Click a task to see its notes.</p>
      <div className="mt-6 rounded-lg border border-gray-200 bg-white px-5">
        <TaskList initial={DEMO} />
      </div>
    </div>
  );
}
