import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import App from '../App';
import { DualSiteAtlas } from '../components/DualSiteAtlas';
import { PlanningToolkit } from '../components/PlanningToolkit';
import { SnanCalendar } from '../components/SnanCalendar';
import { AccommodationGuide } from '../components/AccommodationGuide';

async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container, {
    rules: {
      'color-contrast': { enabled: false },
    },
  });
  expect(results.violations).toEqual([]);
}

describe('Minimalist Landing Page & App Routing', () => {
  it('renders Landing Page at / with 4 core services, zero axe violations, and navigates to /planner', async () => {
    const user = userEvent.setup();
    const { container } = render(<App initialRoute="landing" />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Plan Your Nashik Kumbh 2027 Trip in Minutes/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Everything You Need, Simplified/i })).toBeInTheDocument();

    await expectNoA11yViolations(container);

    const cta = screen.getByRole('button', { name: /Open Interactive Planner/i });
    await user.click(cta);

    await waitFor(() => {
      expect(window.location.pathname).toBe('/planner');
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: /Two Sacred Towns, One Simple Plan/i,
        })
      ).toBeInTheDocument();
    });
  });

  it('supports Command+K Quick Actions modal filtering and jumping straight to Safety ID & Pack List', async () => {
    const user = userEvent.setup();
    const { container } = render(<App initialRoute="planner" />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Open quick actions search/i })).toBeInTheDocument();
    });
    await expectNoA11yViolations(container);

    await user.keyboard('{Control>}k{/Control}');
    const searchInput = screen.getByRole('combobox', { name: /Search quick actions/i });
    expect(searchInput).toBeInTheDocument();

    await user.type(searchInput, 'I-Card');
    await user.keyboard('{Enter}');

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: /Cost Calculator, Day Plan & Safety ID/i })
      ).toBeInTheDocument();
      expect(screen.getByText(/NASHIK KUMBH 2027 · PILGRIM I-CARD/i)).toBeInTheDocument();
    });
  });
});

describe('Interactive Accessibility across All 4 Services', () => {
  it('allows keyboard selection on SVG corridor map markers with zero axe violations', async () => {
    const user = userEvent.setup();
    const { container } = render(<DualSiteAtlas />);

    const marker = screen.getByRole('button', {
      name: /Inspect Kushavarta Tirth & Trimbakeshwar Jyotirlinga/i,
    });
    marker.focus();
    await user.keyboard('{Enter}');

    expect(
      screen.getByRole('heading', { level: 2, name: /Kushavarta Tirth & Trimbakeshwar Jyotirlinga/i })
    ).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });

  it('updates Safety I-Card live inside Readiness tab with zero axe violations', async () => {
    const user = userEvent.setup();
    const { container } = render(<PlanningToolkit externalTab="readiness" />);

    const nameInput = screen.getByLabelText(/Pilgrim Name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Sunita Deshmukh');

    expect(screen.getByText(/Sunita Deshmukh \(68 yrs\)/i)).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it('passes axe-core WCAG audits on SnanCalendar, AccommodationGuide, and Budget tab', async () => {
    const { container: c1 } = render(<SnanCalendar />);
    await expectNoA11yViolations(c1);

    const { container: c2 } = render(<AccommodationGuide />);
    await expectNoA11yViolations(c2);

    const { container: c3 } = render(<PlanningToolkit externalTab="budget" />);
    await expectNoA11yViolations(c3);
  });
});
