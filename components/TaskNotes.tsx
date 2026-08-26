'use client';

// Renders a task's notes as PLAIN TEXT.
// FIXED → INJECTION_XSS: no dangerouslySetInnerHTML — user-controlled note content is
// rendered as text, so stored markup can never execute as script.
export default function TaskNotes({ note }: { note: string }) {
  return (
    <div className="prose mt-3">
      <h4 className="text-sm font-medium text-gray-500">Notes</h4>
      <p className="whitespace-pre-wrap">{note}</p>
    </div>
  );
}
