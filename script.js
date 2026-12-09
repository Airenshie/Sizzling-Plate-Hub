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
    customers = JSON.parse(localStorage.getItem(STORAGE.customers)) || [];
    cart = JSON.parse(localStorage.getItem(STORAGE.cart)) || [];
    currentUser = JSON.parse(localStorage.getItem(STORAGE.currentUser)) || null;
    adminLoggedIn = JSON.parse(localStorage.getItem(STORAGE.admin)) === true;
  } catch (error) {
    menu = structuredClone(DEFAULT_MENU);
    orders = [];
    customers = [];
    cart = [];
    currentUser = null;
    adminLoggedIn = false;
  }

  if (!Array.isArray(menu)) menu = structuredClone(DEFAULT_MENU);
  if (!Array.isArray(orders)) orders = [];
  if (!Array.isArray(customers)) customers = [];
  if (!Array.isArray(cart)) cart = [];

  menu = menu.map(dish => ({
    ...dish,
    image: getDishPhoto(dish.name),
    available: dish.available !== false
  }));

  saveData();
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function showFeedback(message, type = "success") {
  const banner = $("feedback-banner");

  banner.textContent = message;
  banner.className = "feedback " + type;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  setTimeout(() => {
    banner.classList.add("hidden");
  }, 4000);
}

function generateReference() {
  const date = new Date();

  const datePart =
    date.getFullYear() +
    String(date.getMonth() + 1).padStart(2, "0") +
    String(date.getDate()).padStart(2, "0");

  return "SPH-" + datePart + "-" +
    Math.floor(1000 + Math.random() * 9000);
}

/* =========================================
   NAVIGATION
========================================= */

function showSection(sectionId) {
  document.querySelectorAll(".page-section").forEach(section => {
    section.classList.remove("active");
  });

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.remove("active");
  });

  const section = $(sectionId);

  if (!section) return;

  section.classList.add("active");

  const activeButton = document.querySelector(
    `.nav-btn[data-section="${sectionId}"]`
  );

  if (activeButton) {
    activeButton.classList.add("active");
  }

  if (sectionId === "orders-section") renderCustomerOrders();
  if (sectionId === "admin-section") updateAdminView();
  if (sectionId === "account-section") updateCustomerView();
}

document.querySelectorAll(".nav-btn").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.section);
  });
});

/* =========================================
   HERO IMAGE
========================================= */

$("hero-sizzle-img").src = FOOD_PHOTOS.hero;

/* =========================================
   MENU DISPLAY
========================================= */

function renderMenu() {
  const grid = $("menu-grid");

  const search = $("menu-search").value.toLowerCase().trim();
  const category = $("category-filter").value;

  const filtered = menu.filter(dish => {
    const matchesSearch =
      dish.name.toLowerCase().includes(search) ||
      dish.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || dish.category === category;

    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <p class="empty-text">No dishes found.</p>
    `;
    return;
  }

  grid.innerHTML = filtered.map(dish => `
    <article class="dish-card">

      <div class="dish-thumb-wrap">
        <img
          class="dish-img"
          src="${escapeHTML(dish.image || getDishPhoto(dish.name))}"
          alt="${escapeHTML(dish.name)}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${FOOD_PHOTOS.default}'"
        >

        <span class="dish-price-tag">
          ${money(dish.price)}
        </span>
      </div>

      <div class="dish-body">
        <span class="dish-cat">
          ${escapeHTML(dish.category)}
        </span>

        <h3 class="dish-title">
          ${escapeHTML(dish.name)}
        </h3>

        <p class="dish-desc">
          ${escapeHTML(dish.description)}
        </p>

        ${dish.available
          ? `<span class="note-text">Available</span>`
          : `<span class="note-text">Currently unavailable</span>`
        }
      </div>

      <div class="dish-footer">
        <button
          class="btn btn-primary btn-full"
          data-add="${escapeHTML(dish.id)}"
          ${dish.available ? "" : "disabled"}
        >
          Add to Cart
        </button>
      </div>

    </article>
  `).join("");

  grid.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.add);
    });
  });
}

$("menu-search").addEventListener("input", renderMenu);
$("category-filter").addEventListener("change", renderMenu);

/* =========================================
   SHOPPING CART
========================================= */

function addToCart(id) {
  const dish = menu.find(item => item.id === id);

  if (!dish || !dish.available) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      quantity: 1
    });
  }

  saveData();
  renderCart();

  showFeedback(dish.name + " added to your cart!");
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  saveData();
  renderCart();
}

function calculateTotals() {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const itemCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const packaging = itemCount * PACKAGING_FEE;

  return {
    subtotal,
    itemCount,
    packaging,
    total: subtotal + packaging
  };
}

function renderCart() {
  const container = $("cart-items");
  const totals = calculateTotals();

  $("cart-count-badge").textContent =
    totals.itemCount + (totals.itemCount === 1 ? " item" : " items");

  $("cart-subtotal").textContent = money(totals.subtotal);
  $("cart-packaging").textContent = money(totals.packaging);
  $("cart-total").textContent = money(totals.total);

  if (cart.length === 0) {
    container.innerHTML = `
      <p class="empty-text">Your cart is empty.</p>
    `;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">

      <div class="cart-item-info">
        <strong>${escapeHTML(item.name)}</strong>
        <small>${money(item.price)} each</small>
      </div>

      <div class="qty-controls">
        <button class="qty-btn" data-minus="${escapeHTML(item.id)}">−</button>

        <strong>${item.quantity}</strong>

        <button class="qty-btn" data-plus="${escapeHTML(item.id)}">+</button>
      </div>

    </div>
  `).join("");

  container.querySelectorAll("[data-minus]").forEach(button => {
    button.addEventListener("click", () => {
      changeQuantity(button.dataset.minus, -1);
    });
  });

  container.querySelectorAll("[data-plus]").forEach(button => {
    button.addEventListener("click", () => {
      changeQuantity(button.dataset.plus, 1);
    });
  });
}

/* =========================================
   ORDER TYPE
========================================= */

$("order-type").addEventListener("change", () => {
  const isDelivery = $("order-type").value === "Delivery";

  $("address-group").classList.toggle("hidden", !isDelivery);

  $("customer-address").required = isDelivery;
});

/* =========================================
   CUSTOMER REGISTRATION
========================================= */

$("customer-register-form").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("reg-name").value.trim();
  const email = $("reg-email").value.trim().toLowerCase();
  const phone = $("reg-phone").value.trim();
  const address = $("reg-address").value.trim();
  const password = $("reg-password").value;

  if (!name || !email || !phone || !address || !password) {
    showFeedback("Please complete all registration fields.", "error");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showFeedback("Please enter a valid email address.", "error");
    return;
  }

  if (!/^09\d{9}$/.test(phone)) {
    showFeedback("Enter a valid 11-digit mobile number.", "error");
    return;
  }

  if (password.length < 6) {
    showFeedback("Password must contain at least 6 characters.", "error");
    return;
  }

  if (customers.some(customer => customer.email === email)) {
    showFeedback("This email is already registered.", "error");
    return;
  }

  const customer = {
    id: "CUS-" + Date.now(),
    name,
    email,
    phone,
    address,
    password
  };

  customers.push(customer);
  currentUser = customer;

  saveData();
  updateCustomerView();
  fillCheckoutDetails();

  $("customer-register-form").reset();

  showFeedback("Account created successfully!");
});

/* =========================================
   CUSTOMER LOGIN
========================================= */

$("customer-login-form").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("login-email").value.trim().toLowerCase();
  const password = $("login-password").value;

  const customer = customers.find(user =>
    user.email === email && user.password === password
  );

  if (!customer) {
    showFeedback("Incorrect email or password.", "error");
    return;
  }

  currentUser = customer;

  saveData();
  updateCustomerView();
  fillCheckoutDetails();

  $("customer-login-form").reset();

  showFeedback("Welcome back, " + customer.name + "!");
});

/* =========================================
   FILL CHECKOUT DETAILS
========================================= */

function fillCheckoutDetails() {
  if (!currentUser) return;

  $("customer-name").value = currentUser.name || "";
  $("customer-phone").value = currentUser.phone || "";
  $("customer-address").value = currentUser.address || "";
}

/* =========================================
   CUSTOMER PROFILE DISPLAY
========================================= */

function updateCustomerView() {
  const loggedIn = Boolean(currentUser);

  $("customer-logged-in-card").classList.toggle("hidden", !loggedIn);
  $("customer-auth-wrapper").classList.toggle("hidden", loggedIn);

  if (loggedIn) {
    $("logged-in-summary").innerHTML = `
      <strong>Name:</strong> ${escapeHTML(currentUser.name)}<br>
      <strong>Email:</strong> ${escapeHTML(currentUser.email)}<br>
      <strong>Mobile:</strong> ${escapeHTML(currentUser.phone)}<br>
      <strong>Address:</strong> ${escapeHTML(currentUser.address)}
    `;

    fillCheckoutDetails();
  }
}

/* =========================================
   CUSTOMER LOGOUT
========================================= */

$("customer-logout-btn").addEventListener("click", () => {
  currentUser = null;

  saveData();
  updateCustomerView();

  showFeedback("You have successfully logged out.");
});

$("go-order-btn").addEventListener("click", () => {
  showSection("menu-section");
});

/* =========================================
   CHECKOUT
========================================= */

$("checkout-form").addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    showFeedback("Please add dishes to your cart first.", "error");
    return;
  }

  const name = $("customer-name").value.trim();
  const phone = $("customer-phone").value.trim();
  const orderType = $("order-type").value;
  const address = $("customer-address").value.trim();
  const spice = $("spice-level").value;
  const notes = $("order-notes").value.trim();

  if (!name || !phone) {
    showFeedback("Please enter your name and mobile number.", "error");
    return;
  }

  if (!/^09\d{9}$/.test(phone)) {
    showFeedback("Please enter a valid 11-digit mobile number.", "error");
    return;
  }

  if (orderType === "Delivery" && !address) {
    showFeedback("Please enter your delivery address.", "error");
    return;
  }

  const unavailable = cart.some(item => {
    const dish = menu.find(product => product.id === item.id);
    return !dish || !dish.available;
  });

  if (unavailable) {
    showFeedback(
      "One of your selected dishes is unavailable. Please update your cart.",
      "error"
    );
    return;
  }

  const totals = calculateTotals();

  const order = {
    id: generateReference(),
    customerId: currentUser ? currentUser.id : null,
    customerName: name,
    customerPhone: phone,
    customerEmail: currentUser ? currentUser.email : "",
    orderType,
    address: orderType === "Delivery" ? address : "Store Pickup",
    spiceLevel: spice,
    notes,
    items: cart.map(item => ({
      ...item
    })),
    subtotal: totals.subtotal,
    packaging: totals.packaging,
    total: totals.total,
    status: "Pending",
    date: new Date().toLocaleString("en-PH")
  };

  orders.unshift(order);
  cart = [];

  saveData();
  renderCart();
  renderCustomerOrders();
  renderAdminOrders();
  renderAdminStats();

  $("checkout-form").reset();

  $("address-group").classList.remove("hidden");
  $("customer-address").required = true;

  if (currentUser) fillCheckoutDetails();

  const confirmation = $("confirmation-box");

  confirmation.classList.remove("hidden");

  confirmation.innerHTML = `
    <h2>Order Successfully Placed!</h2>

    <p>Thank you for ordering at Sizzling Plate Hub.</p>

    <h3>Order Reference:</h3>
    <h2>${escapeHTML(order.id)}</h2>

    <p><strong>Customer:</strong> ${escapeHTML(order.customerName)}</p>
    <p><strong>Order Type:</strong> ${escapeHTML(order.orderType)}</p>
    <p><strong>Total:</strong> ${money(order.total)}</p>
    <p><strong>Status:</strong> Pending</p>

    <p class="note-text">
      Save your reference number to track your order.
    </p>

    <button type="button" class="btn btn-primary" id="track-new-order">
      Track My Order
    </button>
  `;

  $("track-new-order").addEventListener("click", () => {
    showSection("orders-section");
    $("customer-order-search").value = order.id;
    renderCustomerOrders();
  });

  showFeedback("Your order has been submitted successfully!");
});

/* =========================================
   CUSTOMER ORDER TRACKER
========================================= */

function renderCustomerOrders() {
  const tbody = $("customer-orders-tbody");

  const search = $("customer-order-search").value.toLowerCase().trim();

  const filtered = orders.filter(order => {
    const text = (
      order.id + " " +
      order.customerName
    ).toLowerCase();

    return text.includes(search);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6">No orders found.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(order => `
    <tr>
      <td>
        <strong>${escapeHTML(order.id)}</strong>
        <br><small>${escapeHTML(order.date)}</small>
      </td>

      <td>${escapeHTML(order.customerName)}</td>

      <td>
        ${order.items.map(item =>
          `${escapeHTML(item.name)} × ${item.quantity}`
        ).join("<br>")}
      </td>

      <td>${money(order.total)}</td>

      <td>
        <span class="status-badge status-${escapeHTML(order.status)}">
          ${escapeHTML(order.status)}
        </span>
      </td>

      <td>
        <button class="btn btn-secondary btn-sm"
          data-view-order="${escapeHTML(order.id)}">
          View
        </button>
      </td>
    </tr>
  `).join("");

  tbody.querySelectorAll("[data-view-order]").forEach(button => {
    button.addEventListener("click", () => {
      const order = orders.find(item => item.id === button.dataset.viewOrder);

      if (order) {
        alert(
          "ORDER DETAILS\n\n" +
          "Reference: " + order.id + "\n" +
          "Customer: " + order.customerName + "\n" +
          "Phone: " + order.customerPhone + "\n" +
          "Order Type: " + order.orderType + "\n" +
          "Address: " + order.address + "\n" +
          "Spice Level: " + order.spiceLevel + "\n" +
          "Notes: " + order.notes + "\n" +
          "Total: " + money(order.total) + "\n" +
          "Status: " + order.status
        );
      }
    });
  });
}

$("customer-order-search").addEventListener("input", renderCustomerOrders);

/* =========================================
   ADMIN LOGIN
========================================= */

$("admin-login-form").addEventListener("submit", event => {
  event.preventDefault();

  const username = $("admin-username").value.trim();
  const password = $("admin-password").value;

  if (
    username === ADMIN_USERNAME &&
    password === ADMIN_PASSWORD
  ) {
    adminLoggedIn = true;

    saveData();
    updateAdminView();

    $("admin-login-form").reset();

    showFeedback("Admin login successful!");
  } else {
    showFeedback("Incorrect admin username or password.", "error");
  }
});

function updateAdminView() {
  $("admin-login-card").classList.toggle("hidden", adminLoggedIn);
  $("admin-dashboard").classList.toggle("hidden", !adminLoggedIn);

  if (adminLoggedIn) {
    renderAdminStats();
    renderAdminOrders();
    renderAdminMenu();
  }
}

/* =========================================
   ADMIN LOGOUT
========================================= */

$("admin-logout-btn").addEventListener("click", () => {
  adminLoggedIn = false;

  saveData();
  updateAdminView();

  showFeedback("Admin successfully logged out.");
});

/* =========================================
   ADMIN STATISTICS
========================================= */

function renderAdminStats() {
  const total = orders.length;

  const pending = orders.filter(o => o.status === "Pending").length;
  const preparing = orders.filter(o => o.status === "Preparing").length;
  const completed = orders.filter(o => o.status === "Completed").length;
  const cancelled = orders.filter(o => o.status === "Cancelled").length;

  const revenue = orders
    .filter(o => o.status === "Completed")
    .reduce((sum, o) => sum + Number(o.total), 0);

  $("admin-stats").innerHTML = `
    <div class="stat-card">
      <span>Total Orders</span>
      <strong>${total}</strong>
    </div>

    <div class="stat-card">
      <span>Pending Orders</span>
      <strong>${pending}</strong>
    </div>

    <div class="stat-card">
      <span>Preparing Orders</span>
      <strong>${preparing}</strong>
    </div>

    <div class="stat-card">
      <span>Completed Orders</span>
      <strong>${completed}</strong>
    </div>

    <div class="stat-card">
      <span>Cancelled Orders</span>
      <strong>${cancelled}</strong>
    </div>

    <div class="stat-card">
      <span>Total Sales</span>
      <strong>${money(revenue)}</strong>
    </div>
  `;
}

/* =========================================
   ADMIN ORDER MANAGEMENT
========================================= */

function renderAdminOrders() {
  const tbody = $("admin-orders-tbody");

  if (!tbody) return;

  const search = $("admin-order-search").value.toLowerCase().trim();
  const status = $("admin-status-filter").value;

  const filtered = orders.filter(order => {
    const text = (
      order.id + " " +
      order.customerName + " " +
      order.status
    ).toLowerCase();

    return text.includes(search) &&
      (status === "all" || order.status === status);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6">No orders available.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(order => `
    <tr>

      <td>
        <strong>${escapeHTML(order.id)}</strong>
        <br><small>${escapeHTML(order.date)}</small>
      </td>

      <td>
        ${escapeHTML(order.customerName)}
        <br>
        <small>${escapeHTML(order.orderType)}</small>
        <br>
        <small>${escapeHTML(order.customerPhone)}</small>
      </td>

      <td>
        ${order.items.map(item =>
          `${escapeHTML(item.name)} × ${item.quantity}`
        ).join("<br>")}

        <br><small>Spice: ${escapeHTML(order.spiceLevel)}</small>
        <br><small>Notes: ${escapeHTML(order.notes || "None")}</small>
      </td>

      <td>${money(order.total)}</td>

      <td>
        <span class="status-badge status-${escapeHTML(order.status)}">
          ${escapeHTML(order.status)}
        </span>
      </td>

      <td>
        <select data-status-id="${escapeHTML(order.id)}">
          <option value="Pending" ${order.status === "Pending" ? "selected" : ""}>Pending</option>
          <option value="Preparing" ${order.status === "Preparing" ? "selected" : ""}>Preparing</option>
          <option value="Completed" ${order.status === "Completed" ? "selected" : ""}>Completed</option>
          <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
        </select>
      </td>

    </tr>
  `).join("");

  tbody.querySelectorAll("[data-status-id]").forEach(select => {
    select.addEventListener("change", () => {
      updateOrderStatus(select.dataset.statusId, select.value);
    });
  });
}

function updateOrderStatus(id, status) {
  if (!adminLoggedIn) return;

  const order = orders.find(item => item.id === id);

  if (!order) return;

  order.status = status;

  saveData();

  renderAdminOrders();
  renderAdminStats();
  renderCustomerOrders();

  showFeedback("Order status updated to " + status + ".");
}

$("admin-order-search").addEventListener("input", renderAdminOrders);
$("admin-status-filter").addEventListener("change", renderAdminOrders);

/* =========================================
   ADMIN MENU MANAGEMENT
========================================= */

$("add-menu-form").addEventListener("submit", event => {
  event.preventDefault();

  if (!adminLoggedIn) return;

  const name = $("new-dish-name").value.trim();
  const category = $("new-dish-category").value;
  const price = Number($("new-dish-price").value);
  const description = $("new-dish-desc").value.trim();

  if (!name || !description || !Number.isFinite(price) || price <= 0) {
    showFeedback("Please enter valid dish information.", "error");
    return;
  }

  const dish = {
    id: "D" + Date.now(),
    name,
    category,
    price,
    description,
    image: getDishPhoto(name),
    available: true
  };

  menu.push(dish);

  saveData();

  renderMenu();
  renderAdminMenu();

  $("add-menu-form").reset();

  showFeedback("New dish added successfully!");
});

function renderAdminMenu() {
  const container = $("admin-menu-list");

  if (!container) return;

  if (menu.length === 0) {
    container.innerHTML = "<p>No menu items available.</p>";
    return;
  }

  container.innerHTML = menu.map(dish => `
    <div class="admin-menu-item">

      <div>
        <strong>${escapeHTML(dish.name)}</strong>
        <br>
        <small>${money(dish.price)}</small>
        <br>
        <small>${dish.available ? "Available" : "Unavailable"}</small>
      </div>

      <div class="controls-row">
        <button
          class="btn btn-secondary btn-sm"
          data-toggle-dish="${escapeHTML(dish.id)}">
          ${dish.available ? "Disable" : "Enable"}
        </button>

        <button
          class="btn btn-danger-outline btn-sm"
          data-delete-dish="${escapeHTML(dish.id)}">
          Delete
        </button>
      </div>

    </div>
  `).join("");

  container.querySelectorAll("[data-toggle-dish]").forEach(button => {
    button.addEventListener("click", () => {
      const dish = menu.find(item => item.id === button.dataset.toggleDish);

      if (!dish) return;

      dish.available = !dish.available;

      saveData();
      renderAdminMenu();
      renderMenu();

      showFeedback("Menu availability updated.");
    });
  });

  container.querySelectorAll("[data-delete-dish]").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.deleteDish;

      if (!confirm("Are you sure you want to delete this dish?")) return;

      menu = menu.filter(item => item.id !== id);
      cart = cart.filter(item => item.id !== id);

      saveData();

      renderAdminMenu();
      renderMenu();
      renderCart();

      showFeedback("Dish deleted successfully.");
    });
  });
}

/* =========================================
   EXPORT JSON
========================================= */

$("export-json-btn").addEventListener("click", () => {
  if (!adminLoggedIn) return;

  const data = {
    menu,
    orders,
    customers,
    exportedAt: new Date().toISOString()
  };

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "sizzling-plate-hub-backup.json";

  link.click();

  URL.revokeObjectURL(url);

  showFeedback("JSON backup exported successfully.");
});

/* =========================================
   IMPORT JSON
========================================= */

$("import-json-input").addEventListener("change", event => {
  if (!adminLoggedIn) return;

  const file = event.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);

      if (
        !Array.isArray(data.menu) ||
        !Array.isArray(data.orders) ||
        !Array.isArray(data.customers)
      ) {
        throw new Error("Invalid backup structure.");
      }

      if (!confirm("Import this backup? Existing data will be replaced.")) {
        event.target.value = "";
        return;
      }

      menu = data.menu.map(dish => ({
        ...dish,
        image: getDishPhoto(dish.name),
        available: dish.available !== false
      }));

      orders = data.orders;
      customers = data.customers;
      cart = [];

      saveData();

      renderMenu();
      renderCart();
      renderAdminMenu();
      renderAdminOrders();
      renderAdminStats();
      renderCustomerOrders();

      showFeedback("Backup imported successfully!");

    } catch (error) {
      showFeedback("Invalid JSON backup file.", "error");
    }

    event.target.value = "";
  };

  reader.readAsText(file);
});

/* =========================================
   RESET DEMO DATA
========================================= */

$("reset-demo-btn").addEventListener("click", () => {
  if (!adminLoggedIn) return;

  const confirmed = confirm(
    "Are you sure? This will delete all saved orders, customers, and menu changes."
  );

  if (!confirmed) return;

  menu = structuredClone(DEFAULT_MENU);
  orders = [];
  customers = [];
  cart = [];
  currentUser = null;

  saveData();

  renderMenu();
  renderCart();
  renderAdminMenu();
  renderAdminOrders();
  renderAdminStats();
  renderCustomerOrders();
  updateCustomerView();

  showFeedback("Demo data has been reset.");
});

/* =========================================
   INITIALIZE APPLICATION
========================================= */

function initializeApp() {
  loadData();

  $("hero-sizzle-img").src = FOOD_PHOTOS.hero;

  renderMenu();
  renderCart();
  renderCustomerOrders();

  updateCustomerView();
  updateAdminView();

  $("address-group").classList.toggle(
    "hidden",
    $("order-type").value !== "Delivery"
  );

  $("customer-address").required =
    $("order-type").value === "Delivery";
}

initializeApp();
