// Edit business details here
export const config = {
  whatsapp: "91 8907654677", // country code + number, digits only
  phone: "+91 89076 54677",
  address: "22/3, East Street, Anna nagar, Chennai",
  hours: "10AM - 9PM",
  mapEmbed: "https://share.google/bde61vYLlThwJqS3Q", // Google Maps > Share > Embed a map > src URL
  studio: "[Your Studio Name]",
  studioLink: "mailto:hello@yourstudio.example",
  socials: { Instagram: "#", Facebook: "#", Youtube: "#" },
};
export const wa = (text) =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`;
export const order = (name) =>
  wa(
    `Hello Munchora! I would like to order ${name}. Please share the details.`
  );
export const img = (id, w = 700) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const categories = [
  ["Burgers", "1568901346375-23c9450c58cd"],
  ["Pizza", "1513104890138-7c749659a591"],
  ["Sandwiches", "1528735602780-2552fd46c7af"],
  ["French Fries", "1573080496219-bb080dd4f877"],
  ["Wraps & Rolls", "1626700051175-6818013e1d4f"],
  ["Snacks", "1513456852971-30c0b8199d4d"],
  ["Milkshakes", "1572490122747-3968b75cc699"],
  ["Cold Beverages", "1461023058943-07fcbe16d735"],
];
const p = (category, name, price, id, text, tag) => ({
  category,
  name,
  price,
  id,
  text,
  tag,
});
export const products = [
  p(
    "Burgers",
    "Classic Cheese Burger",
    149,
    "1568901346375-23c9450c58cd",
    "Juicy patty, melted cheese, house sauce."
  ),
  p(
    "Burgers",
    "Double Smash Burger",
    219,
    "1553979459-d2229ba7433b",
    "Two crisp-edged patties, double cheese.",
    "Bestseller"
  ),
  p(
    "Burgers",
    "Spicy Chicken Burger",
    179,
    "1606755962773-d324e0a13086",
    "Crunchy chicken with a fiery mayo."
  ),
  p(
    "Pizza",
    "Margherita Pizza",
    199,
    "1574071318508-1cdbab80d002",
    "Tomato, mozzarella and fresh basil."
  ),
  p(
    "Pizza",
    "Farmhouse Pizza",
    249,
    "1565299624946-b28f40a0ae38",
    "Garden vegetables on a golden crust."
  ),
  p(
    "Pizza",
    "Loaded Cheese Pizza",
    279,
    "1513104890138-7c749659a591",
    "For people who want the cheese pull."
  ),
  p(
    "French Fries",
    "Crispy French Fries",
    99,
    "1573080496219-bb080dd4f877",
    "Golden, salted, gone in minutes."
  ),
  p(
    "French Fries",
    "Peri Peri Fries",
    129,
    "1630384060421-cb20d0e0649d",
    "Tossed in our zingy peri peri dust."
  ),
  p(
    "Snacks",
    "Loaded Nachos",
    159,
    "1513456852971-30c0b8199d4d",
    "Crunchy chips, cheese, salsa and jalapeños."
  ),
  p(
    "Sandwiches",
    "Grilled Veg Sandwich",
    139,
    "1528735602780-2552fd46c7af",
    "Toasted, stacked and fresh."
  ),
  p(
    "Wraps & Rolls",
    "Paneer Tikka Wrap",
    149,
    "1626700051175-6818013e1d4f",
    "Smoky paneer, crunchy onion, mint."
  ),
  p(
    "Milkshakes",
    "Chocolate Milkshake",
    129,
    "1572490122747-3968b75cc699",
    "Thick, cold and very chocolatey."
  ),
  p(
    "Milkshakes",
    "Oreo Milkshake",
    149,
    "1579954115545-a95591f28bfc",
    "Cookies blended into creamy vanilla."
  ),
  p(
    "Cold Beverages",
    "Cold Coffee",
    119,
    "1461023058943-07fcbe16d735",
    "Chilled, frothy café classic."
  ),
];
export const reviews = [
  [
    "Aarav",
    "The smash burger has the crispiest edges. I'm already planning my next visit.",
  ],
  ["Priya", "Peri peri fries and an Oreo shake made my whole evening."],
  [
    "Kabir",
    "Ordering on WhatsApp was quick and easy. Loved the loaded nachos!",
  ],
];
