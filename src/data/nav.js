export const NAV = [
  { label: "NEW", href: "/new" },
  { label: "BEST", href: "/best" },
  {
    label: "OUTER",
    href: "/category/outer",
    children: [
      { label: "Jacket", href: "/category/outer?sub=Jacket" },
      { label: "Coat", href: "/category/outer?sub=Coat" },
      { label: "Cardigan", href: "/category/outer?sub=Cardigan" },
      { label: "Trench", href: "/category/outer?sub=Trench" },
    ],
  },
  {
    label: "BLOUSE / SHIRT",
    href: "/category/blouse",
    children: [
      { label: "Blouse", href: "/category/blouse?sub=Blouse" },
      { label: "Shirt", href: "/category/blouse?sub=Shirt" },
      { label: "Basic", href: "/category/blouse?sub=Basic" },
      { label: "Feminine", href: "/category/blouse?sub=Feminine" },
    ],
  },
  {
    label: "KNIT",
    href: "/category/knit",
    children: [
      { label: "Knit Top", href: "/category/knit?sub=Knit Top" },
      { label: "Cardigan", href: "/category/knit?sub=Cardigan" },
      { label: "Vest", href: "/category/knit?sub=Vest" },
    ],
  },
  {
    label: "DRESS",
    href: "/category/dress",
    children: [
      { label: "Mini", href: "/category/dress?sub=Mini" },
      { label: "Midi", href: "/category/dress?sub=Midi" },
      { label: "Long", href: "/category/dress?sub=Long" },
    ],
  },
];
