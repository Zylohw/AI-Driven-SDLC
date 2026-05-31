// [ARCHITECT ROLE]
// src/providers/travelProvider.ts → combine both APIs into a full destination profile

import { fetchDestinationImage } from '../services/unsplash';
import { generateItinerary } from '../services/gemini';
import { Destination, DestinationProfile } from '../types';

export async function getDestinationProfile(destination: Destination): Promise<DestinationProfile> {
  const [imageUrl, geminiData] = await Promise.all([
    fetchDestinationImage(destination.name),
    generateItinerary(destination.name)
  ]);

  return {
    destination,
    imageUrl,
    description: geminiData.description,
    itinerary: geminiData.itinerary
  };
}

// Mock database of destinations for search
export const MOCK_DESTINATIONS: Destination[] = [
  { id: '1', name: 'Paris', region: 'Europe', type: 'City' },
  { id: '2', name: 'Kyoto', region: 'Asia', type: 'Culture' },
  { id: '3', name: 'Maui', region: 'North America', type: 'Beach' },
  { id: '4', name: 'Banff', region: 'North America', type: 'Nature' },
  { id: '5', name: 'Rome', region: 'Europe', type: 'History' },
];

export async function searchDestinations(query: string, regionFilter?: string): Promise<Destination[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = MOCK_DESTINATIONS;
      if (query) {
        results = results.filter(d => d.name.toLowerCase().includes(query.toLowerCase()));
      }
      if (regionFilter) {
        results = results.filter(d => d.region === regionFilter);
      }
      resolve(results);
    }, 200);
  });
}
