import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders single semantic h1 and primary Trichy reflexology hero CTA', () => {
  render(<App />);
  const headings = screen.getAllByRole('heading', { level: 1 });
  expect(headings).toHaveLength(1);
  expect(headings[0]).toHaveTextContent(/Best Foot Reflexology in Trichy/i);
  expect(screen.getByRole('link', { name: /Book Session via WhatsApp/i })).toBeInTheDocument();
});

test('renders consistent Melapudur Trichy NAP details, local areas, and core sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /About Royal Foot Care/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Our Signature Reflexology & Spa Services/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Benefits of Foot Reflexology/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Serving All of Tiruchirappalli/i })).toBeInTheDocument();
  expect(screen.getByText(/Thillai Nagar/i)).toBeInTheDocument();
  expect(screen.getByText(/Srirangam/i)).toBeInTheDocument();
  expect(screen.getAllByText(/620001/).length).toBeGreaterThanOrEqual(2);
  expect(screen.queryByText(/620008/)).not.toBeInTheDocument();
  expect(screen.getAllByText(/\+91 79047 47979/).length).toBeGreaterThanOrEqual(2);
});

test('pricing filter tabs toggle single sessions and value packages', () => {
  render(<App />);
  const packagesTab = screen.getByRole('tab', { name: /Value Packages/i });
  fireEvent.click(packagesTab);

  expect(screen.getByRole('heading', { name: /Gold Package/i })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: /Express Foot Reflexology/i })).not.toBeInTheDocument();

  const singleTab = screen.getByRole('tab', { name: /Single Sessions/i });
  fireEvent.click(singleTab);

  expect(screen.getByRole('heading', { name: /Express Foot Reflexology/i })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: /Gold Package/i })).not.toBeInTheDocument();
});

test('FAQ accordion expands and collapses answers', () => {
  render(<App />);
  const secondFaqBtn = screen.getByRole('button', {
    name: /How much does foot reflexology cost at Royal Foot Care\?/i,
  });
  expect(secondFaqBtn).toHaveAttribute('aria-expanded', 'false');

  fireEvent.click(secondFaqBtn);
  expect(secondFaqBtn).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText(/₹1,800 \(90 min Combo\)/i)).toBeInTheDocument();
});
