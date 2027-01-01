import { render, screen } from '@testing-library/react';

import Radio from '../../components/Radio/Radio';

describe('Radio', () => {
  it('renders without crashing', () => {
    const { container } = render(<Radio />);
    expect(container).toBeInTheDocument();
  });

  it('retains native radio semantics and state', () => {
    render(<Radio name="plan" title="Pro" value="pro" defaultChecked />);

    const radio = screen.getByRole('radio', { name: 'Pro' });
    expect(radio).toBeChecked();
    expect(radio).toHaveAttribute('type', 'radio');
  });
});

describe('Radio bare', () => {
  it('draws only the button, named by the label the app writes around it', () => {
    const { container } = render(<label><Radio bare name="size" value="l" /> Large</label>);
    expect(screen.getByRole('radio', { name: 'Large' })).toHaveClass('volta-radio_button');
    expect(container.querySelectorAll('label')).toHaveLength(1);
  });
});
