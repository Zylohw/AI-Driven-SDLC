// [ARCHITECT ROLE]
// src/services/gemini.ts → generate itineraries using Google Gemini API

import { DayItinerary } from "../types";

export async function generateItinerary(destination: string): Promise<{description: string, itinerary: DayItinerary[]}> {
  // Mocking the Gemini API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        description: `Explore the wonders of ${destination}. Experience breathtaking views, rich culture, and unforgettable adventures.`,
        itinerary: [
          {
            day: 1,
            title: "Arrival and City Tour",
            activities: ["Arrive at hotel", "Walk around the city center", "Welcome dinner"]
          },
          {
            day: 2,
            title: "Cultural Immersion",
            activities: ["Visit local museums", "Try street food", "Evening cultural show"]
          },
          {
            day: 3,
            title: "Nature and Relaxation",
            activities: ["Morning hike", "Spa afternoon", "Sunset view"]
          }
        ]
      });
    }, 400);
  });
}
