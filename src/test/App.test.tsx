// [QA ROLE]
// Add unit tests using vitest + @testing-library/react
// Test search functionality
// Test itinerary rendering
// Test filter components

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';

vi.mock('../providers/travelProvider', () => ({
  searchDestinations: vi.fn((query, region) => {
    const mock = [
      { id: '1', name: 'Paris', region: 'Europe', type: 'City' },
      { id: '2', name: 'Kyoto', region: 'Asia', type: 'Culture' }
    ];
    let res = mock;
    if (query) res = res.filter(d => d.name.toLowerCase().includes(query.toLowerCase()));
    if (region) res = res.filter(d => d.region === region);
    return Promise.resolve(res);
  }),
  getDestinationProfile: vi.fn((dest) => {
    return Promise.resolve({
      destination: dest,
      imageUrl: 'https://example.com/image.jpg',
      description: 'Mock description',
      itinerary: [
        { day: 1, title: 'Arrival', activities: ['Activity 1'] },
        { day: 2, title: 'Explore', activities: ['Activity 2'] }
      ]
    });
  })
}));

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the search view initially', async () => {
    render(<App />);
    expect(screen.getByText('Discover Your Next Adventure')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText('Paris')).toBeInTheDocument();
      expect(screen.getByText('Kyoto')).toBeInTheDocument();
    });
  });

  it('tests search functionality', async () => {
    render(<App />);
    const searchInput = screen.getByPlaceholderText('Search destinations...');
    fireEvent.change(searchInput, { target: { value: 'Paris' } });
    
    await waitFor(() => {
      expect(screen.getByText('Paris')).toBeInTheDocument();
      expect(screen.queryByText('Kyoto')).not.toBeInTheDocument();
    });
  });

  it('tests filter components', async () => {
    render(<App />);
    const select = screen.getByLabelText('Region filter');
    fireEvent.change(select, { target: { value: 'Asia' } });

    await waitFor(() => {
      expect(screen.getByText('Kyoto')).toBeInTheDocument();
      expect(screen.queryByText('Paris')).not.toBeInTheDocument();
    });
  });

  it('tests itinerary rendering', async () => {
    render(<App />);
    
    // Wait for list to load
    await waitFor(() => {
      expect(screen.getByText('Paris')).toBeInTheDocument();
    });

    // Click on Paris
    fireEvent.click(screen.getByText('Paris'));

    // Wait for detail view
    await waitFor(() => {
      expect(screen.getByText('Your AI Itinerary')).toBeInTheDocument();
      expect(screen.getByText('Day 1')).toBeInTheDocument();
      expect(screen.getByText('Day 2')).toBeInTheDocument();
      expect(screen.getByText('Arrival')).toBeInTheDocument();
    });
    
    // Click on Day 2
    fireEvent.click(screen.getByText('Day 2'));
    await waitFor(() => {
      expect(screen.getByText('Explore')).toBeInTheDocument();
      expect(screen.getByText('Activity 2')).toBeInTheDocument();
    });
  });
});
