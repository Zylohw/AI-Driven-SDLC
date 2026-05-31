export interface Destination {
  id: string;
  name: string;
  region: string;
  type: string;
}

export interface DayItinerary {
  day: number;
  title: string;
  activities: string[];
}

export interface DestinationProfile {
  destination: Destination;
  imageUrl: string;
  description: string;
  itinerary: DayItinerary[];
}
