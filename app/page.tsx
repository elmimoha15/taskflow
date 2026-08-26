import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold tracking-tight">Get your team&apos;s work done</h1>
      <p className="mt-4 text-lg text-gray-600">
        TaskFlow is a simple, shared task list for small teams. Create tasks, add notes, and
        keep everyone in sync.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link href="/tasks" className="rounded-md bg-black px-5 py-3 text-white">Open your tasks</Link>
        <Link href="/settings" className="rounded-md border border-gray-300 px-5 py-3">Settings</Link>
      </div>
    </div>
  );
}
