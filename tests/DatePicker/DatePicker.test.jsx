import { render, screen, fireEvent, within } from '@testing-library/react';

import DatePicker from '../../components/DatePicker/DatePicker';

const field = () => screen.getByRole('textbox');
const day = (name) => screen.getByRole('button', { name });

describe('DatePicker', () => {
  it('renders without crashing', () => {
    const { container } = render(<DatePicker />);
    expect(container).toBeInTheDocument();
  });

  it('shows an empty field when it has no date', () => {
    render(<DatePicker />);
    expect(field()).toHaveValue('');
  });

  it('shows the defaultValue in the default format', () => {
    render(<DatePicker defaultValue={new Date(2026, 5, 15)} />);
    expect(field()).toHaveValue('Jun 15, 2026');
  });

  it('writes the date in the given format', () => {
    render(<DatePicker defaultValue={new Date(2026, 5, 15)} format="yyyy-MM-dd" />);
    expect(field()).toHaveValue('2026-06-15');
  });

  it('is labelled by its label prop', () => {
    render(<DatePicker label="Start date" />);
    expect(screen.getByLabelText('Start date')).toBe(field());
  });

  it('is a read-only text field that announces a popup', () => {
    render(<DatePicker />);
    expect(field()).toHaveAttribute('readonly');
    expect(field()).toHaveAttribute('aria-haspopup', 'dialog');
  });

  it('opens the calendar on focus and says so', () => {
    const { container } = render(<DatePicker defaultValue={new Date(2026, 5, 15)} />);
    expect(container.querySelector('.volta-dropdown')).not.toHaveClass('is-open');
    expect(field()).toHaveAttribute('aria-expanded', 'false');

    fireEvent.focus(field());
    expect(container.querySelector('.volta-dropdown')).toHaveClass('is-open');
    expect(field()).toHaveAttribute('aria-expanded', 'true');
  });

  it('opens the calendar on click', () => {
    const { container } = render(<DatePicker />);
    fireEvent.click(field());
    expect(container.querySelector('.volta-dropdown')).toHaveClass('is-open');
  });

  describe('choosing a date', () => {
    it('calls onChange with a Date for the chosen day, shows it and closes', () => {
      const onChange = jest.fn();
      const { container } = render(<DatePicker defaultValue={new Date(2026, 5, 15)} onChange={onChange} />);
      fireEvent.focus(field());
      fireEvent.click(day('June 20, 2026'));

      const chosen = onChange.mock.calls[0][0];
      expect(chosen).toBeInstanceOf(Date);
      expect([chosen.getFullYear(), chosen.getMonth(), chosen.getDate()]).toEqual([2026, 5, 20]);
      expect(field()).toHaveValue('Jun 20, 2026');
      expect(container.querySelector('.volta-dropdown')).not.toHaveClass('is-open');
    });

    it('works without an onChange', () => {
      render(<DatePicker defaultValue={new Date(2026, 5, 15)} />);
      fireEvent.focus(field());
      expect(() => fireEvent.click(day('June 3, 2026'))).not.toThrow();
      expect(field()).toHaveValue('Jun 3, 2026');
    });

    it('picks a date from an empty field, starting on the current month', () => {
      const onChange = jest.fn();
      render(<DatePicker onChange={onChange} />);
      fireEvent.focus(field());
      fireEvent.click(screen.getAllByRole('button', { name: /^\w+ 1, \d{4}$/ })[0]);
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange.mock.calls[0][0].getDate()).toBe(1);
    });

    it('stays open while paging through months, and keeps the chosen date unchanged', () => {
      const value = new Date(2026, 0, 31);
      const { container } = render(<DatePicker defaultValue={value} />);
      fireEvent.focus(field());
      fireEvent.click(screen.getByRole('button', { name: 'Next month' }));

      expect(container.querySelector('.volta-dropdown')).toHaveClass('is-open');
      expect(screen.getByRole('button', { name: 'February 1, 2026' })).toBeInTheDocument();
      expect(field()).toHaveValue('Jan 31, 2026');
      expect(value.getMonth()).toBe(0);
    });
  });

  describe('controlled', () => {
    it('shows the value prop and follows it', () => {
      const { rerender } = render(<DatePicker value={new Date(2026, 5, 15)} />);
      expect(field()).toHaveValue('Jun 15, 2026');
      rerender(<DatePicker value={new Date(2026, 6, 4)} />);
      expect(field()).toHaveValue('Jul 4, 2026');
    });

    it('reports a chosen date but waits for the parent to change the value', () => {
      const onChange = jest.fn();
      render(<DatePicker value={new Date(2026, 5, 15)} onChange={onChange} />);
      fireEvent.focus(field());
      fireEvent.click(day('June 20, 2026'));
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(field()).toHaveValue('Jun 15, 2026');
    });

    it('can be cleared by passing null', () => {
      const { rerender } = render(<DatePicker value={new Date(2026, 5, 15)} />);
      rerender(<DatePicker value={null} />);
      expect(field()).toHaveValue('');
    });
  });

  describe('limits', () => {
    const limited = (props) => render(
      <DatePicker defaultValue={new Date(2026, 5, 15)} minDate={new Date(2026, 5, 10)} maxDate={new Date(2026, 5, 20)} {...props} />
    );

    it('disables days outside minDate and maxDate, ends included', () => {
      limited();
      expect(day('June 9, 2026')).toBeDisabled();
      expect(day('June 10, 2026')).toBeEnabled();
      expect(day('June 20, 2026')).toBeEnabled();
      expect(day('June 21, 2026')).toBeDisabled();
    });

    it('does not choose a disabled day', () => {
      const onChange = jest.fn();
      limited({ onChange });
      fireEvent.focus(field());
      fireEvent.click(day('June 21, 2026'));
      expect(onChange).not.toHaveBeenCalled();
      expect(field()).toHaveValue('Jun 15, 2026');
    });
  });

  describe('disabled and read-only', () => {
    it('does not open when disabled', () => {
      const { container } = render(<DatePicker disabled defaultValue={new Date(2026, 5, 15)} />);
      expect(field()).toBeDisabled();
      fireEvent.click(field());
      fireEvent.focus(field());
      expect(container.querySelector('.volta-dropdown')).not.toHaveClass('is-open');
    });

    it('shows only the formatted date when readonly', () => {
      render(<DatePicker readonly defaultValue={new Date(2026, 5, 15)} />);
      expect(screen.queryByRole('textbox')).toBeNull();
      expect(screen.getByText('Jun 15, 2026')).toBeInTheDocument();
    });

    it('shows nothing for a readonly picker without a date', () => {
      const { container } = render(<DatePicker readonly />);
      expect(within(container).queryByRole('textbox')).toBeNull();
      expect(container).toHaveTextContent('');
    });
  });
});

describe('DatePicker typeable', () => {
  const type = (text) => {
    fireEvent.focus(field());
    fireEvent.change(field(), { target: { value: text } });
  };

  it('is a plain text field', () => {
    render(<DatePicker typeable />);
    expect(field()).not.toHaveAttribute('readonly');
  });

  it.each([['9/25/2026'], ['09-25-26'], ['2026-09-25'], ['Sep 25, 2026']])('reads %s on Enter', (text) => {
    const onChange = jest.fn();
    render(<DatePicker typeable onChange={onChange} />);
    type(text);
    fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 8, 25));
    expect(field()).toHaveValue('Sep 25, 2026');
  });

  it('reads typed text when the box loses focus', () => {
    const onChange = jest.fn();
    render(<DatePicker typeable onChange={onChange} />);
    type('1/2/2027');
    fireEvent.blur(field());
    expect(onChange).toHaveBeenCalledWith(new Date(2027, 0, 2));
  });

  it('puts the date back and says why when the text is not a date', () => {
    const onChange = jest.fn();
    render(<DatePicker typeable defaultValue={new Date(2026, 5, 15)} onChange={onChange} />);
    type('2/31/2026');
    fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onChange).not.toHaveBeenCalled();
    expect(field()).toHaveValue('Jun 15, 2026');
    expect(screen.getByText('Try a date like 9/25/2026')).toBeInTheDocument();
  });

  it('refuses a typed date outside minDate and maxDate', () => {
    const onChange = jest.fn();
    render(<DatePicker typeable minDate={new Date(2026, 0, 1)} onChange={onChange} />);
    type('12/31/2025');
    fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByText('Pick a date in the allowed range')).toBeInTheDocument();
  });

  it('Escape drops the typed text', () => {
    render(<DatePicker typeable defaultValue={new Date(2026, 5, 15)} />);
    type('7/4');
    fireEvent.keyDown(field(), { key: 'Escape' });
    expect(field()).toHaveValue('Jun 15, 2026');
  });

  it('has no grey overlay, so a click elsewhere still lands', () => {
    const { container } = render(<DatePicker typeable />);
    fireEvent.focus(field());
    expect(container.querySelector('.dropdown-overlay')).toBeNull();
  });
});

describe('DatePicker clearable', () => {
  it('shows an × that empties the field', () => {
    const onChange = jest.fn();
    render(<DatePicker clearable defaultValue={new Date(2026, 5, 15)} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Clear date' }));
    expect(onChange).toHaveBeenCalledWith(null);
    expect(field()).toHaveValue('');
    expect(screen.queryByRole('button', { name: 'Clear date' })).toBeNull();
  });

  it('clears when the typed text is emptied', () => {
    const onChange = jest.fn();
    render(<DatePicker typeable clearable defaultValue={new Date(2026, 5, 15)} onChange={onChange} />);
    fireEvent.change(field(), { target: { value: '' } });
    fireEvent.blur(field());
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('has no × without a date', () => {
    render(<DatePicker clearable />);
    expect(screen.queryByRole('button', { name: 'Clear date' })).toBeNull();
  });
});

describe('DatePicker calendar keyboard and Today', () => {
  it('moves between days with the arrow keys, across months', () => {
    render(<DatePicker defaultValue={new Date(2026, 5, 30)} />);
    fireEvent.focus(field());
    const june30 = day('June 30, 2026');
    expect(june30).toHaveAttribute('tabindex', '0');
    june30.focus();
    fireEvent.keyDown(june30, { key: 'ArrowRight' });
    expect(day('July 1, 2026')).toHaveFocus();
    fireEvent.keyDown(day('July 1, 2026'), { key: 'ArrowUp' });
    expect(day('June 24, 2026')).toHaveFocus();
    fireEvent.keyDown(day('June 24, 2026'), { key: 'PageDown' });
    expect(day('July 24, 2026')).toHaveFocus();
  });

  it('does not move onto a day outside the range', () => {
    render(<DatePicker defaultValue={new Date(2026, 5, 10)} minDate={new Date(2026, 5, 10)} />);
    fireEvent.focus(field());
    const june10 = day('June 10, 2026');
    june10.focus();
    fireEvent.keyDown(june10, { key: 'ArrowLeft' });
    expect(june10).toHaveFocus();
  });

  it('chooses today with showToday', () => {
    const onChange = jest.fn();
    render(<DatePicker showToday onChange={onChange} />);
    fireEvent.focus(field());
    fireEvent.click(screen.getByRole('button', { name: 'Today' }));
    const now = new Date();
    expect(onChange).toHaveBeenCalledWith(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
  });
});

describe('DatePicker parseDate and month limits', () => {
  it('reads typed text with its own parseDate', () => {
    const onChange = jest.fn();
    render(<DatePicker typeable parseDate={(text) => (text === 'xmas' ? new Date(2026, 11, 25) : null)} onChange={onChange} />);
    fireEvent.change(field(), { target: { value: 'xmas' } });
    fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 11, 25));
  });

  it('stops the month arrows at minDate and maxDate', () => {
    render(<DatePicker defaultValue={new Date(2026, 8, 15)} minDate={new Date(2026, 8, 10)} maxDate={new Date(2026, 8, 20)} />);
    fireEvent.focus(field());
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next month' })).toBeDisabled();
  });
});
