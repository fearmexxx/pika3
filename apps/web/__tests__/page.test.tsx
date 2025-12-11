import { render, screen } from '@testing-library/react';
import Home from '../src/app/page';

describe('Home', () => {
  it('renders welcome message', () => {
    render(<Home />);
    const heading = screen.getByText('Welcome to Pickleball Hub');
    expect(heading).toBeInTheDocument();
  });
});
