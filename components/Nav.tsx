import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
      <Link href="/" className="text-lg font-semibold">TaskFlow</Link>
      <div className="flex gap-5 text-sm text-gray-600">
        <Link href="/tasks" className="hover:text-black">Tasks</Link>
        <Link href="/settings" className="hover:text-black">Settings</Link>
        <Link href="/login" className="hover:text-black">Sign in</Link>
      </div>
    </nav>
  );
}
