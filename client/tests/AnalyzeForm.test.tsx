import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import Analyze from '@/pages/Analyze';

function renderAnalyze() {
  return render(
    <MemoryRouter>
      <TooltipProvider>
        <Analyze />
      </TooltipProvider>
    </MemoryRouter>
  );
}

describe('Analyze page form validation gating', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders 10 textareas and disables Analyze until all 10 are 150–250 words', () => {
    renderAnalyze();

    const textareas = screen.getAllByRole('textbox');
    expect(textareas).toHaveLength(10);
    expect(screen.getByText('0 of 10 ready')).toBeInTheDocument();

    const analyzeBtn = screen.getByRole('button', { name: /analyze/i });
    expect(analyzeBtn).toBeDisabled();
  });

  it('enables Analyze when Fill with sample text populates all 10 valid passages and re-disables if one drops below 150 words', () => {
    renderAnalyze();

    const fillBtn = screen.getByRole('button', { name: /fill with sample text/i });
    fireEvent.click(fillBtn);

    expect(screen.getByText('10 of 10 ready')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /analyze/i })).toBeEnabled();

    const firstTextarea = screen.getByLabelText(/passage 01/i);
    fireEvent.change(firstTextarea, { target: { value: 'Too short now' } });
    fireEvent.blur(firstTextarea);

    expect(screen.getByText('9 of 10 ready')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /analyze/i })).toBeDisabled();
    expect(screen.getByText(/text 01 needs 147 more words/i)).toBeInTheDocument();
  });
});
