export const NAV_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "The room", href: "/the-room" },
  { label: "Private dining", href: "/private-dining" },
  { label: "Gift cards", href: "/gift-cards" },
] as const;

export const ABSOLUTE_NAV = [
  ...NAV_LINKS,
  { label: "Reservations", href: "/reservations" },
] as const;
