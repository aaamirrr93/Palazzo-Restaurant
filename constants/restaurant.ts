export const RESTAURANT = {
  name: "Palazzo",
  addressLine: "14 Rue de Bretagne",
  cityLine: "75003 Paris",
  email: "hello@palazzo.restaurant",
  eventsEmail: "events@palazzo.restaurant",
  entrance: "Own entrance on Rue Charlot",
  hours: [
    { days: "Tuesday to Thursday", time: "18:30 to 23:00" },
    { days: "Friday and Saturday", time: "12:30 to 14:30, 18:30 to 23:30" },
    { days: "Sunday and Monday", time: "Closed" },
  ],
  directions:
    "https://maps.google.com/?q=14+Rue+de+Bretagne+75003+Paris",
  resy: "https://resy.com/cities/paris-fr/venues/palazzo",
  socials: [{ label: "Instagram", href: "https://instagram.com/" }],
} as const;

export const BOOKING = {
  menuPrice: 145,
  pairingPrice: 95,
  pairingFreePrice: 65,
  giftDeliveryCost: 6,
  openAheadDays: 60,
  turn: "19:00",
  times: ["18:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
} as const;
