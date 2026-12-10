// @vitest-environment jsdom

import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { App } from './App';
import type { SpaContent } from './spaContent';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const primarySections = ['Relax in another orbit.', 'Ready for liftoff?'];

test('renders the hero and readable treatment cards without fetching the API', () => {
  const fetchSpy = vi.fn().mockResolvedValue(new Response(null, { status: 503 }));
  vi.stubGlobal('fetch', fetchSpy);

  render(<App />);

  expect(screen.getByRole('link', { name: "Grande Spa's" })).toBeTruthy();
  expect(screen.getByRole('heading', { level: 1, name: primarySections[0] })).toBeTruthy();
  const menu = screen.getByRole('region', { name: 'Pick your escape.' });
  const cards = within(menu).getAllByRole('listitem');
  const expectedTreatments = [
    ['Swedish Massage', /flowing strokes and gentle kneading/],
    ['Hydrating Facial', /cleanse, light exfoliation, and a moisturizing mask/],
    ['Aromatherapy Soak', /warm, lightly scented bath/],
  ] as const;
  expect(cards).toHaveLength(expectedTreatments.length);
  expectedTreatments.forEach(([name, description], index) => {
    const card = within(cards[index]);
    expect(card.getByRole('heading', { level: 3, name })).toBeTruthy();
    expect(card.getByText(description)).toBeTruthy();
    expect(cards[index].hasAttribute('tabindex')).toBe(false);
  });
  expect(screen.getByRole('link', { name: 'Explore treatments' }).getAttribute('href')).toBe(`#${menu.id}`);
  expect(screen.getByRole('link', { name: 'Skip to content' }).getAttribute('href')).toBe(`#${screen.getByRole('main').id}`);
  expect(fetchSpy).not.toHaveBeenCalled();
});

test('preview has two disabled booking controls and no actionable sample contact details', () => {
  render(<App />);

  for (const section of primarySections) {
    const area = within(screen.getByRole('region', { name: section }));
    const button = area.getByRole<HTMLButtonElement>('button', {
      name: 'Book a visit',
      description: 'Booking is disabled in this preview.',
    });
    expect(button.disabled).toBe(true);
  }
  expect(screen.getByText('Fictional sample contact details — not monitored')).toBeTruthy();
  expect(screen.getByText('(202) 555-0142').closest('a')).toBeNull();
  expect(screen.getByText('hello@grandespa.example').closest('a')).toBeNull();
  expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
    '#main', '#top', '#treatments', '#treatments',
  ]);
});

const launchActions = [
  { label: 'Book a visit', action: { kind: 'booking', href: 'https://booking.example/visit' } },
  { label: 'Contact us', action: { kind: 'contact', href: 'mailto:team@launch.example' } },
] as const satisfies readonly { label: string; action: SpaContent['action'] }[];

test.each(launchActions)('uses the same "$label" link in both sections and hides preview details', ({ label, action }) => {
  render(<App content={{ intro: 'Take time to unwind.', treatments: [], action }} />);

  for (const section of primarySections) {
    const area = within(screen.getByRole('region', { name: section }));
    expect(area.getByRole('link', { name: label }).getAttribute('href')).toBe(action.href);
  }
  expect(screen.queryByRole('button')).toBeNull();
  expect(screen.queryByText(/Booking is disabled|Draft preview only|Fictional sample contact details/)).toBeNull();
  expect(screen.queryByText('(202) 555-0142')).toBeNull();
  expect(screen.queryByText('hello@grandespa.example')).toBeNull();
});
