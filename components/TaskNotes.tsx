'use client';

// Renders a task's rich-text notes. [Veilguard test fixture]
// VULN → INJECTION_XSS: user-controlled note HTML is injected via dangerouslySetInnerHTML
//        with no sanitization (no DOMPurify), so a stored note can run scripts.
export default function TaskNotes({ note }: { note: string }) {
  return (
    <div className="prose mt-3">
      <h4 className="text-sm font-medium text-gray-500">Notes</h4>
      <div dangerouslySetInnerHTML={{ __html: note }} />
    </div>
  );
}
