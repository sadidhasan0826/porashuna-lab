/* Edit this file to manage your shop. */

const STORE = {
  // Country code + number, digits only (no +, spaces or dashes).
  whatsappNumber: "YOUR_WHATSAPP_NUMBER",
  currency: "BDT"
};

const CATEGORIES = {
  PLAN: "Organise your time and tasks.",
  FOCUS: "Give your study sessions your attention.",
  ACHIEVE: "Work towards your goals.",
  LIFE: "Essentials for everyday student life."
};

const PRODUCTS = [
  {
    id: "ultimate-student-productivity-kit", // unique, lowercase, hyphens
    name: "Ultimate Student Productivity Kit",
    category: "PLAN",
    price: 149,
    summary: "A 12-page PDF and a Digital Productivity Dashboard.",
    includes: ["12-page PDF", "Digital Productivity Dashboard"],
    cover: "",     // e.g. "images/kit-cover.jpg"
    previews: []   // e.g. ["images/page-1.jpg", "images/dashboard.jpg"]
  }
  // Add the next product here: put a comma after the } above.
];
