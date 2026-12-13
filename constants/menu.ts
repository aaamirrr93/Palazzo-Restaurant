export interface Course {
  id: string;
  numeral: string;
  name: string;
  description: string;
  pairing: string;
  image: string;
}

export const COURSES: Course[] = [
  {
    id: "course-01",
    numeral: "I",
    name: "Heirloom tomato, burrata, basil",
    description:
      "Tomatoes at their ripest, torn burrata, first-press basil oil.",
    pairing: "Sancerre rosé 2023",
    image: "/images/menu/course-01.jpg",
  },
  {
    id: "course-02",
    numeral: "II",
    name: "Langoustine, blood orange, finger lime",
    description:
      "Raw langoustine in herb oil, blood orange, finger lime pearls.",
    pairing: "Albariño 2022",
    image: "/images/menu/course-02.jpg",
  },
  {
    id: "course-03",
    numeral: "III",
    name: "Beetroot, smoked cream, rye",
    description: "Hand-cut beetroot tartare, smoked crème fraîche, crisp rye.",
    pairing: "Savagnin 2020",
    image: "/images/menu/course-03.jpg",
  },
  {
    id: "course-04",
    numeral: "IV",
    name: "Scallop, brown butter, hazelnut",
    description:
      "Hand-dived scallops, foaming butter, toasted hazelnut.",
    pairing: "Chablis Premier Cru 2022",
    image: "/images/menu/course-04.jpg",
  },
  {
    id: "course-05",
    numeral: "V",
    name: "Agnolotti, sage, aged parmesan",
    description:
      "Pasta pinched by hand each afternoon, sage brown butter, 36-month parmesan.",
    pairing: "Barbera d’Alba 2021",
    image: "/images/menu/course-05.jpg",
  },
  {
    id: "course-06",
    numeral: "VI",
    name: "Black cod, miso, dashi",
    description: "Cod cured for three days in white miso, kombu dashi, charred leek.",
    pairing: "Junmai daiginjo sake",
    image: "/images/menu/course-06.jpg",
  },
  {
    id: "course-07",
    numeral: "VII",
    name: "Duck, cherry, charred endive",
    description: "Dry-aged duck breast, morello cherry jus, endive from the grill.",
    pairing: "Pinot noir 2019",
    image: "/images/menu/course-07.jpg",
  },
  {
    id: "course-08",
    numeral: "VIII",
    name: "Chocolate, blood orange, cocoa nib",
    description: "Dark chocolate crémeux, blood orange, cocoa nib tuile.",
    pairing: "Banyuls Grand Cru",
    image: "/images/menu/course-08.jpg",
  },
];

export const GLASS_WINES = [
  { category: "Champagne", name: "Bérêche & Fils, Brut Réserve", price: 19 },
  {
    category: "White",
    name: "Chablis Premier Cru, Montmains 2022",
    price: 16,
  },
  { category: "Orange", name: "Savagnin ouillé, Jura 2020", price: 15 },
  { category: "Red", name: "Pinot noir, Côte de Nuits 2019", price: 18 },
  { category: "Red", name: "Barbera d’Alba, Piedmont 2021", price: 14 },
  { category: "Sweet", name: "Banyuls Grand Cru, Roussillon", price: 12 },
];

export const ALLERGENS = [
  "Gluten",
  "Dairy",
  "Nuts",
  "Shellfish",
  "Fish",
  "Egg",
];
