import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WordCounter } from '@/components/analyzer/WordCounter';

describe('WordCounter', () => {
  it('shows words-needed guidance when count is under 150', () => {
    render(<WordCounter count={120} />);
    expect(screen.getByText('120 / 150–250')).toBeInTheDocument();
    expect(screen.getByText('(30 more words needed)')).toBeInTheDocument();
  });

  it('shows Ready state when count is within 150–250 inclusive', () => {
    const { rerender } = render(<WordCounter count={150} />);
    expect(screen.getByText('150 / 150–250')).toBeInTheDocument();
    expect(screen.getByText('(Ready)')).toBeInTheDocument();

    rerender(<WordCounter count={250} />);
    expect(screen.getByText('250 / 150–250')).toBeInTheDocument();
    expect(screen.getByText('(Ready)')).toBeInTheDocument();
  });

  it('shows words-over warning when count exceeds 250', () => {
    render(<WordCounter count={265} />);
    expect(screen.getByText('265 / 150–250')).toBeInTheDocument();
    expect(screen.getByText('(15 words over)')).toBeInTheDocument();
  });
});
