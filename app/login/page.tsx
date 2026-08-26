'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const signIn = async () => {
    await supabase.auth.signInWithOtp({ email });
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      {sent ? (
        <p className="mt-4 text-sm text-gray-600">Check your email for a magic link.</p>
      ) : (
        <div className="mt-6 space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          />
          <button onClick={signIn} className="w-full rounded-md bg-black px-4 py-2 text-white">
            Send magic link
          </button>
        </div>
      )}
    </div>
  );
}
