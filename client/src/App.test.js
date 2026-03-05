import { render, screen } from '@testing-library/react';
import App from './App';

test('renders shell with dashboard', () => {
  render(<App />);
  const heading = screen.getByText(/Dashboard/i);
  expect(heading).toBeInTheDocument();
});
