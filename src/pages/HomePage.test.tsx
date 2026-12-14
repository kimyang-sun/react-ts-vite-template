import { render, screen } from '@testing-library/react';
import HomePage from './HomePage';

test('홈 제목이 보인다', () => {
  render(<HomePage />);
  expect(
    screen.getByRole('heading', { name: 'pagemaker-ai' }),
  ).toBeInTheDocument();
});
