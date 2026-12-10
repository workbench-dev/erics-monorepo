import { useEffect, useState } from 'react';

type Greeting =
  | { status: 'loading' }
  | { status: 'success'; message: string }
  | { status: 'error' };

export function App() {
  const [greeting, setGreeting] = useState<Greeting>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    async function loadGreeting() {
      try {
        const response = await fetch('/api/hello', { signal: controller.signal });
        if (!response.ok) throw new Error(`API returned ${response.status}`);

        const body: { message?: unknown } | null = await response.json();
        if (typeof body?.message !== 'string') throw new Error('Invalid greeting');
        if (!controller.signal.aborted) {
          setGreeting({ status: 'success', message: body.message });
        }
      } catch {
        if (!controller.signal.aborted) setGreeting({ status: 'error' });
      }
    }

    void loadGreeting();
    return () => controller.abort();
  }, []);

  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <section className="rounded-base border border-default bg-neutral-primary p-6 shadow-xs">
        <h1 className="mb-4 text-2xl font-semibold text-heading">Monorepo starter</h1>
        {greeting.status === 'loading' && (
          <p role="status" className="flex items-center gap-2 text-body">
            <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-default border-t-brand" />
            Loading greeting…
          </p>
        )}
        {greeting.status === 'success' && <p role="status" className="text-body">{greeting.message}</p>}
        {greeting.status === 'error' && (
          <p role="alert" className="rounded-base border border-danger-subtle bg-danger-soft p-4 text-danger-strong">
            Could not load the greeting. Check that the API is running and refresh the page.
          </p>
        )}
      </section>
    </main>
  );
}
