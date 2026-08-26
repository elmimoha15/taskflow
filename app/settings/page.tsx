'use client';

import { useState } from 'react';

export default function SettingsPage() {
  const [displayName, setDisplayName] = useState('');
  const [saved, setSaved] = useState(false);

  const save = async () => {
    // Calls the (vulnerable) account API. In a real app this would go through an
    // authenticated server action.
    await fetch('/api/account', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ userId: 'me', displayName }),
    });
    setSaved(true);
  };

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <label className="mt-6 block text-sm font-medium">Display name</label>
      <input
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
      />
      <button onClick={save} className="mt-4 rounded-md bg-black px-4 py-2 text-white">Save</button>
      {saved && <p className="mt-3 text-sm text-green-600">Saved.</p>}

      <div className="mt-10 border-t border-gray-200 pt-6">
        <h2 className="text-lg font-medium">Billing</h2>
        <p className="mt-1 text-sm text-gray-500">You are on the Free plan.</p>
        <button className="mt-3 rounded-md border border-gray-300 px-4 py-2">Upgrade to Pro</button>
      </div>
    </div>
  );
}
