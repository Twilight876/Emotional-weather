
// This is a mock service to simulate fetching data from a Reddit-like API.
// In a real-world scenario, this would make an actual API call.

const mockData: { [key: string]: string[] } = {
  'san diego': [
    "Anyone know what's up with the seals at La Jolla Cove today?",
    "Traffic on the 805 is insane again.",
    "Sun's out! Perfect day for Balboa Park.",
    "Padres win! What a game!",
    "My rent just went up 15%. I can't afford this city anymore.",
    "Looking for the best California burrito, any recommendations?",
    "The sunset at Sunset Cliffs was absolutely breathtaking.",
    "Heard a loud boom in North Park. Anyone else?",
    "Feeling hopeful about the new tech jobs coming to the area.",
  ],
  'new york': [
    "The subway is delayed... again. Shocking.",
    "Just saw a rat carry a whole slice of pizza. Classic NYC.",
    "Central Park is beautiful this time of year.",
    "Can't believe the price of a cocktail in this city.",
    "Another high-rise going up, blocking my view.",
    "The energy in Times Square is electric, but so overwhelming.",
    "Excited for the new Broadway show opening next week!",
    "Feeling lonely in a city of 8 million people.",
    "Just got tickets to the Knicks game, let's go!",
  ],
  'london': [
    "The tube strike is making my commute a nightmare.",
    "Rainy day, perfect for a museum visit.",
    "Enjoying a pint at a proper pub. Nothing better.",
    "Worried about the cost of living crisis.",
    "The queue for the Tate Modern is massive.",
    "So excited for the Notting Hill Carnival!",
    "The diversity of food in this city is incredible.",
    "Just trying to avoid eye contact on the Northern line.",
    "Is it just me or is everyone complaining about the weather?",
  ],
};

export const fetchRedditPosts = (city: string): Promise<string[]> => {
  console.log(`Fetching mock Reddit posts for: ${city}`);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const cityKey = city.toLowerCase();
      if (mockData[cityKey]) {
        resolve(mockData[cityKey]);
      } else {
        // Resolve with an empty array for unknown cities to be handled in the App component
        resolve([]);
      }
    }, 800); // Simulate network delay
  });
};
