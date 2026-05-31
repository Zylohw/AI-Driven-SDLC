// [ARCHITECT ROLE]
// Design a clean component architecture with separation of concerns
// src/services/unsplash.ts → fetch destination images from Unsplash API

export async function fetchDestinationImage(query: string): Promise<string> {
  // Using placedog as a mock for Unsplash API when no key is provided, or a generic placeholder
  // In a real scenario, this would call https://api.unsplash.com/search/photos
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80`);
    }, 300);
  });
}
