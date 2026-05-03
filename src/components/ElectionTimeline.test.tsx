import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ElectionTimeline from './ElectionTimeline';

describe('ElectionTimeline', () => {
  it('renders the critical deadlines timeline', () => {
    render(<ElectionTimeline />);
    expect(screen.getByText(/Critical Deadlines/i)).toBeTruthy();
    expect(screen.getByText(/Election Day/i)).toBeTruthy();
  });

  it('includes Google Calendar links', () => {
    render(<ElectionTimeline />);
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].getAttribute('href')).toContain('calendar.google.com');
  });
});
