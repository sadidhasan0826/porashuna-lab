
/* Porashona Lab Product Catalogue */

const STORE = {
  whatsappNumber: "8801572228465",
  currency: "৳"
};

const CATEGORIES = {
  PLAN: "Organise your time and tasks.",
  FOCUS: "Give your study sessions your attention.",
  ACHIEVE: "Work towards your goals.",
  LIFE: "Essentials for everyday student life."
};

// Calendar sample links. Edit them here.
const SAMPLES = {
  classic: "https://drive.google.com/file/d/1o3mdArhvHwPHSM7DXSmUuQs0zJ7W-BDR/view?usp=drivesdk",
  art: "https://drive.google.com/file/d/14acwnLtWFwDWLkpBX0RqCgooWgtIDtGx/view?usp=drivesdk"
};

const PRODUCTS = [
  {
    id: "ultimate-student-productivity-kit",
    name: "Ultimate Student Productivity Kit",
    category: "PLAN",
    price: 149,
    summary: "A complete student productivity system with a 12-page PDF and Digital Productivity Dashboard.",
    includes: [
      "12-page Productivity PDF",
      "Monthly Overview",
      "Weekly Planner",
      "Daily Planner",
      "Assignment & Deadline Tracker",
      "Study Session Log",
      "Habit Tracker",
      "Exam Preparation Planner",
      "Digital Productivity Dashboard"
    ],
    cover: "images/kit-cover.png",
    previews: [
      "images/monthly.png",
      "images/weekly.png",
      "images/habit.png",
      "images/dashboard.png"
    ],
    sample: "https://drive.google.com/file/d/1qmmBembn4YpfCxs6iIxtZKUxdL-9DQXC/view?usp=drivesdk"
  },
  {
    id: "calendar-2027-classic",
    name: "2027 Calendar Planner — The Classic Edition",
    category: "PLAN",
    price: 129,
    format: "A4 Landscape Printable PDF",
    summary: "An elegant artistic-minimalist 36-page calendar planner for organising the year.",
    includes: [
      "2027 Year-at-a-Glance",
      "Bangladesh Holiday Calendar",
      "12 Monthly Calendar Pages",
      "12 Monthly Focus Pages",
      "Annual Goals & Planning",
      "4 Quarterly Reviews",
      "Year-End Review"
    ],
    cover: "images/classic-2027-cover.png",
    previews: [
      "images/classic-2027-preview-1.png",
      "images/classic-2027-preview-2.png",
      "images/classic-2027-preview-3.png"
    ],
    sample: SAMPLES.classic
  },
  {
    id: "calendar-2027-art",
    name: "2027 Calendar Planner — The Art Edition",
    category: "PLAN",
    price: 149,
    format: "A4 Landscape Printable PDF",
    summary: "A colourful, expressive 36-page calendar planner featuring Art Nouveau-inspired botanical illustrations.",
    includes: [
      "2027 Year-at-a-Glance",
      "Bangladesh Holiday Calendar",
      "12 Monthly Calendar Pages",
      "12 Monthly Focus Pages",
      "Annual Goals & Planning",
      "4 Quarterly Reviews",
      "Year-End Review"
    ],
    cover: "images/art-2027-cover.png",
    previews: [
      "images/art-2027-preview-1.png",
      "images/art-2027-preview-2.png",
      "images/art-2027-preview-3.png"
    ],
    sample: SAMPLES.art
  },
  {
    id: "calendar-2027-collection",
    name: "2027 Calendar Planner — Complete Collection",
    category: "PLAN",
    price: 199,
    format: "A4 Landscape Printable PDF",
    summary: "Get both editions of the Porashona Lab 2027 Calendar Planner together.",
    includes: [
      "The Classic Edition PDF — 36 pages",
      "The Art Edition PDF — 36 pages",
      "72 pages total"
    ],
    cover: "images/collection-2027-cover.png",
    previews: [
      "images/classic-2027-preview-1.png",
      "images/classic-2027-preview-2.png",
      "images/art-2027-preview-1.png",
      "images/art-2027-preview-2.png"
    ],
    samples: [
      { label: "Classic Edition Sample", url: SAMPLES.classic },
      { label: "Art Edition Sample", url: SAMPLES.art }
    ]
  }
];
