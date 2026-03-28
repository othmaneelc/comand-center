export const clientsData = [
  {
    id: "cdz",
    name: "Centre Dentaire Zahir",
    doctorName: "Dr. Mohamed Amine Zahir",
    location: "Casablanca, Morocco",
    niche: "Medical / Dental",
    contractSigned: "March 3, 2026",
    contractLengthMonths: 3,
    setupFee: "Paid",
    retainerAmount: 1000,
    retainerCurrency: "MAD",
    paymentSchedule: ["March 31", "April 30", "May 31"],
    website: "dr-zahir.vercel.app",
    competitor: "Clinique Dentaire La Colline",
    platformsManaged: [
      { name: "Instagram", status: "Healthy", check: true },
      { name: "Facebook", status: "Healthy", check: true },
      { name: "Google Business Profile", status: "Healthy", check: true }
    ],
    deliverables: [
      "Website built and deployed (dark navy/gold, Playfair Display + Jost)",
      "GBP fully optimized",
      "WhatsApp review campaign launched",
      "3 posts/week content schedule running",
      "Comment replies + inbox management active"
    ],
    // Dummy metrics for now
    googleRating: "4.9",
    reviewCount: 342,
    igFollowers: "12.4k",
    igReach: "45.2K",
    fbFollowers: "8.2k",
    contractProgress: 35, // ~1 month in
    retainerDueDays: 3, // Assuming today is 28th, due 31st
  },
  // We can keep the dummy ones so the dashboard roster looks full
  {
    id: "luxeskin",
    name: "Luxe Skin Clinic",
    niche: "Aesthetics",
    doctorName: "Dr. L. Skin",
    location: "Rabat, Morocco",
    googleRating: "4.7",
    reviewCount: 128,
    igFollowers: "34.1k",
    igReach: "120k",
    fbFollowers: "15k",
    retainerAmount: 18000,
    retainerCurrency: "MAD",
    retainerDueDays: 4,
    contractProgress: 88,
    platformsManaged: [],
    deliverables: []
  },
  {
    id: "urbanfitness",
    name: "Urban Fitness",
    niche: "Gym / Health",
    doctorName: "U. Fitness",
    location: "Casablanca, Morocco",
    googleRating: "4.8",
    reviewCount: 890,
    igFollowers: "8.9k",
    igReach: "12k",
    fbFollowers: "22k",
    retainerAmount: 8500,
    retainerCurrency: "MAD",
    retainerDueDays: 2,
    contractProgress: 12,
    platformsManaged: [],
    deliverables: []
  },
  {
    id: "elevatereal",
    name: "Elevate Real Estate",
    niche: "Real Estate",
    doctorName: "E. Real Estate",
    location: "Tangier, Morocco",
    googleRating: "4.5",
    reviewCount: 45,
    igFollowers: "45.2k",
    igReach: "210k",
    fbFollowers: "4.1k",
    retainerAmount: 25000,
    retainerCurrency: "MAD",
    retainerDueDays: 18,
    contractProgress: 52,
    platformsManaged: [],
    deliverables: []
  }
];
