"use strict";

/* =========================================
   SIZZLING PLATE HUB
   COMPLETE ONLINE ORDERING SYSTEM
========================================= */

const $ = id => document.getElementById(id);

const STORAGE = {
  menu: "sizzlingMenu",
  orders: "sizzlingOrders",
  customers: "sizzlingCustomers",
  cart: "sizzlingCart",
  currentUser: "sizzlingCurrentUser",
  admin: "sizzlingAdminLoggedIn"
};

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "sizzling123";
const PACKAGING_FEE = 15;

/* =========================================
   REAL FOOD PHOTOS
========================================= */

const FOOD_PHOTOS = {
  hero: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=90",
  sisig: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=85",
  beef: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85",
  chicken: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=85",
  shrimp: "https://images.unsplash.com/photo-1565680018434-b583b0b4f5d2?auto=format&fit=crop&w=700&q=85",
  rice: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85",
  drink: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=85",
  default: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85"
};

function getDishPhoto(name) {
  const dish = String(name).toLowerCase();

  if (dish.includes("sisig")) return FOOD_PHOTOS.sisig;
  if (dish.includes("beef") || dish.includes("salpicao")) return FOOD_PHOTOS.beef;
  if (dish.includes("chicken")) return FOOD_PHOTOS.chicken;
  if (dish.includes("shrimp") || dish.includes("gambas")) return FOOD_PHOTOS.shrimp;
  if (dish.includes("rice")) return FOOD_PHOTOS.rice;

  if (
    dish.includes("drink") ||
    dish.includes("calamansi") ||
    dish.includes("juice") ||
    dish.includes("cooler")
  ) {
    return FOOD_PHOTOS.drink;
  }

  return FOOD_PHOTOS.default;
}

/* =========================================
   DEFAULT MENU
========================================= */

const DEFAULT_MENU = [
  {
    id: "D001",
    name: "Classic Pork Sisig",
    category: "Pork & Beef",
    price: 189,
    description: "Crispy pork sisig with onions and egg.",
    image: FOOD_PHOTOS.sisig,
    available: true
  },
  {
    id: "D002",
    name: "Sizzling Beef Salpicao",
    category: "Pork & Beef",
    price: 249,
    description: "Tender beef cubes with garlic butter sauce.",
    image: FOOD_PHOTOS.beef,
    available: true
  },
  {
    id: "D003",
    name: "Sizzling Pork Steak",
    category: "Pork & Beef",
    price: 219,
    description: "Juicy pork steak with savory sauce.",
    image: FOOD_PHOTOS.beef,
    available: true
  },
  {
    id: "D004",
    name: "Honey Garlic Chicken",
    category: "Chicken & Seafood",
    price: 199,
    description: "Tender chicken glazed with honey garlic sauce.",
    image: FOOD_PHOTOS.chicken,
    available: true
  },
  {
    id: "D005",
    name: "Buttered Gambas",
    category: "Chicken & Seafood",
    price: 229,
    description: "Fresh shrimp cooked in garlic butter.",
    image: FOOD_PHOTOS.shrimp,
    available: true
  },
  {
    id: "D006",
    name: "Garlic Butter Shrimp",
    category: "Chicken & Seafood",
    price: 259,
    description: "Delicious shrimp with buttery garlic sauce.",
    image: FOOD_PHOTOS.shrimp,
    available: true
  },
  {
    id: "D007",
    name: "Garlic Rice",
    category: "Sides & Drinks",
    price: 45,
    description: "Freshly cooked rice with toasted garlic.",
    image: FOOD_PHOTOS.rice,
    available: true
  },
  {
    id: "D008",
    name: "Iced Calamansi Cooler",
    category: "Sides & Drinks",
    price: 55,
    description: "Refreshing cold calamansi drink.",
    image: FOOD_PHOTOS.drink,
    available: true
  }
];

/* =========================================
   APPLICATION DATA
========================================= */

let menu = [];
let orders = [];
let customers = [];
let cart = [];
let currentUser = null;
let adminLoggedIn = false;

const money = amount =>
  Number(amount || 0).toLocaleString("en-PH", {
    style: "currency",
    currency: "PHP"
  });

function saveData() {
  localStorage.setItem(STORAGE.menu, JSON.stringify(menu));
  localStorage.setItem(STORAGE.orders, JSON.stringify(orders));
  localStorage.setItem(STORAGE.customers, JSON.stringify(customers));
  localStorage.setItem(STORAGE.cart, JSON.stringify(cart));

  localStorage.setItem(
    STORAGE.currentUser,
    JSON.stringify(currentUser)
  );

  localStorage.setItem(
    STORAGE.admin,
    JSON.stringify(adminLoggedIn)
  );
}

function loadData() {
  try {
    menu = JSON.parse(localStorage.getItem(STORAGE.menu)) || structuredClone(DEFAULT_MENU);
    orders = JSON.parse(localStorage.getItem(STORAGE.orders)) || [];
    customers = JSON.parse(localStorage.getItem(STORAGE.custome
