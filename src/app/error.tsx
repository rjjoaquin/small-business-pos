"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-headline-small">Something went wrong</h1>
      <button type="button" onClick={reset} className="button button-filled mt-4">
        Try again
      </button>
    </main>
  );
}
