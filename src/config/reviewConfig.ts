// Helper function to get a random integer

// Array of all possible questions
export const questions = [
  { id: 1, text: "Cleanliness of Public Areas such as Lobby 33.33%" },
  { id: 2, text: "Cleanliness of Guest room/bath" },
  { id: 3, text: "Maintenance of guest room/Bath" },
  { id: 4, text: "The staff helped me feel welcome throughout my stay" },
  { id: 5, text: "The staff genuinely cared for me" },
  { id: 6, text: "Responsiveness of staff to your needs" },
  { id: 7, text: "Staff Friendliness at Check-in" },
  { id: 8, text: "Speed/Efficiency of Check-In" },
  { id: 9, text: "Restaurant food quality/Presentations" },
  { id: 10, text: "Restaurant service speed/efficiency" },
  { id: 11, text: "Overall in-room dining experience" },
  { id: 12, text: "OSAT" },
  { id: 13, text: "Return to Hotel" },
  { id: 14, text: "Recommend" },
  { id: 15, text: "Fitness /Pool offerings met my needs" },
];

// Array defining the composite groups
export const composites = [
  {
    name: "Physical Composite",
    questionIds: [1, 2, 3], // Corresponds to question IDs 1, 2, and 3
  },
  {
    name: "Service Composite",
    questionIds: [4, 5, 6, 7],
  },
  {
    name: "Arrival Composite",
    questionIds: [7, 8],
  },
  {
    name: "FOOD AND BEVERAGE COMPOSITE",
    questionIds: [9, 10, 11],
  },
  {
    name: "GUEST LOYALTY COMPOSITE",
    questionIds: [12, 13, 14],
  },
];

