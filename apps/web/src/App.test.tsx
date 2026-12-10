// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { App } from './App';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test('shows a loading state before displaying the API greeting', async () => {
  const fetchGreeting = vi.fn().mockResolvedValue(Response.json({ message: 'Hello from FastAPI!' }));
  vi.stubGlobal('fetch', fetchGreeting);

  render(<App />);

  expect(screen.getByRole('status').textContent).toMatch(/Loading greeting/);
  expect(await screen.findByText('Hello from FastAPI!')).toBeTruthy();
  expect(fetchGreeting).toHaveBeenCalledWith('/api/hello', { signal: expect.any(AbortSignal) });
});

test('shows an error for an unsuccessful API response', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 503 })));

  render(<App />);

  expect((await screen.findByRole('alert')).textContent).toMatch(/Could not load the greeting/);
});

test('shows an error when the API cannot be reached', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

  render(<App />);

  expect((await screen.findByRole('alert')).textContent).toMatch(/Could not load the greeting/);
});
