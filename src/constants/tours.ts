
export type Tour = {
  id: string;
  name: string;
  location: string;
  heroImage: string;
  duration: string;
  distance: string;
  rating: string;
  reviews: string;
  price: string;
  originalPrice?: string;
  description: string;
  highlights: string[];
  gallery: string[];
  route: {
    time: string;
    title: string;
    description: string;
  }[];
};

export const tours: Tour[] = [
  {
    id: "tavarua-island",
    name: "Tavarua Island",
    location: "Nadi, Fiji",
    heroImage:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
    duration: "10-12hrs",
    distance: "28km",
    rating: "4.8",
    reviews: "256",
    price: "₹12,500",
    originalPrice: "₹15,000",

    description:
      "Tavarua Island is a heart-shaped tropical paradise located in the Mamanuca Islands of Fiji, surrounded by crystal-clear waters and coral reefs. The island spans approximately 29 acres and is known for its luxury surf resort, pristine white sand beaches, and world-famous surfing spots like Cloudbreak.",

    highlights: [
      "Crystal-clear turquoise waters",
      "Beautiful white sand beaches",
      "World-famous Cloudbreak surf spot",
      "Tropical island surroundings",
      "Scenic boat journey",
    ],

    gallery: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8",
    ],

    route: [
      {
        time: "08:00 AM",
        title: "Departure from Nadi",
        description: "Start your scenic journey towards the island.",
      },
      {
        time: "09:30 AM",
        title: "Island Arrival",
        description: "Explore the tropical island and enjoy the views.",
      },
      {
        time: "11:00 AM",
        title: "Beach Activities",
        description: "Enjoy swimming, snorkeling and relaxing.",
      },
      {
        time: "01:00 PM",
        title: "Lunch & Leisure",
        description: "Enjoy your island experience and local cuisine.",
      },
      {
        time: "04:00 PM",
        title: "Return Journey",
        description: "Head back with unforgettable memories.",
      },
    ],
  },

  {
    id: "altea",
    name: "Altea",
    location: "Costa Blanca, Spain",
    heroImage:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57",
    duration: "6-8hrs",
    distance: "15km",
    rating: "4.8",
    reviews: "184",
    price: "₹8,500",
    originalPrice: "₹10,000",

    description:
      "Discover Altea, a beautiful Mediterranean coastal town in Spain. Explore charming whitewashed streets, peaceful beaches, scenic viewpoints and the unique architecture of its historic old town.",

    highlights: [
      "Mediterranean coastline",
      "Historic old town",
      "Beautiful coastal views",
      "Local Spanish cuisine",
      "Photography viewpoints",
    ],

    gallery: [
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      "https://images.unsplash.com/photo-1498307833015-e7b400441eb8",
    ],

    route: [
      {
        time: "09:00 AM",
        title: "Town Arrival",
        description: "Explore the beautiful coastal town.",
      },
      {
        time: "11:00 AM",
        title: "Old Town Walk",
        description: "Discover traditional streets and architecture.",
      },
      {
        time: "01:00 PM",
        title: "Lunch Break",
        description: "Enjoy local Mediterranean cuisine.",
      },
      {
        time: "03:00 PM",
        title: "Coastal Exploration",
        description: "Relax and enjoy the beautiful sea views.",
      },
    ],
  },

  {
    id: "maldives",
    name: "Maldives",
    location: "Maldives",
    heroImage:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8",
    duration: "3-5 Days",
    distance: "Varies",
    rating: "4.9",
    reviews: "320",
    price: "₹25,000",
    originalPrice: "₹30,000",

    description:
      "Experience the Maldives, a tropical paradise famous for turquoise lagoons, white sandy beaches, overwater villas and extraordinary marine life. Enjoy peaceful island stays and unforgettable ocean adventures.",

    highlights: [
      "Overwater villas",
      "Crystal-clear lagoons",
      "Snorkeling and diving",
      "Sunset cruises",
      "Luxury island experiences",
    ],

    gallery: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    ],

    route: [
      {
        time: "10:00 AM",
        title: "Airport Arrival",
        description: "Arrive and transfer to your island resort.",
      },
      {
        time: "01:00 PM",
        title: "Resort Check-in",
        description: "Settle into your tropical accommodation.",
      },
      {
        time: "04:00 PM",
        title: "Island Exploration",
        description: "Enjoy the beach and lagoon surroundings.",
      },
      {
        time: "07:00 PM",
        title: "Sunset Experience",
        description: "Enjoy a beautiful sunset by the ocean.",
      },
    ],
  },
];
