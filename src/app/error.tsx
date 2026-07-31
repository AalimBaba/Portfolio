"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main style={{ padding: "2rem", maxWidth: 720, margin: "0 auto" }}>
      <h1>Something went wrong</h1>
      <p>The portfolio encountered an unexpected error. Please retry.</p>
      <button onClick={reset} style={{ marginTop: "1rem" }}>
        Retry
      </button>
    </main>
  );
}
