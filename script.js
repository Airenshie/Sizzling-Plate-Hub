// ===============================
// SIZZLING PLATE HUB - script.js
// ===============================

const $ = (id) => document.getElementById(id);

const KEYS = {
  menu: "sph_menu",
  orders: "sph_orders",
  customers: "sph_customers",
  currentUser: "sph_current_user"
};

const defaultMenu = [
  {
    id: 1,
    name: "Pork Sisig",
    category: "Sizzling Meals",
    price: 149,
    description: "Classic sizzling pork sisig.",
    photo: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    available: true
  },
  {
    id: 2,
    name: "Chicken Sisig",
    category: "Sizzling Meals",
    price: 139,
    description: "Juicy chicken sisig with special sauce.",
    photo: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600",
    available: true
  },
  {
    id: 3,
    name: "Beef Tapa",
    category: "Sizzling Meals",
    price: 159,
    description: "Tender beef tapa served with rice.",
    photo: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600",
    available: true
  },
  {
    id: 4,
    name: "Sizzling Liempo",
    category: "Sizzling Meals",
    price: 169,
    description: "Grilled pork belly served hot.",
    photo: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    available: true
  },
  {
    id: 5,
    name: "Sizzling Gambas",
    category: "Sizzling Meals",
    price: 179,
    description: "Shrimp cooked with garlic and spices.",
    photo: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600",
    available: true
  },
  {
    id: 6,
    name: "Garlic Rice",
    category: "Add-ons",
    price: 35,
    description: "Flavorful garlic fried rice.",
    photo: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
    available: true
  },
  {
    id: 7,
    name: "Iced Tea",
    category: "Drinks",
    price: 35,
    description: "Refreshing house iced tea.",
    photo: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600",
    available: true
  },
  {
    id: 8,
    name: "Extra Egg",
    category: "Add-ons",
    price: 20,
    description: "One freshly cooked egg.",
    photo: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600",
    available: true
  }
];

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

let menu = loadData(KEYS.menu, defaultMenu);
let orders = loadData(KEYS.orders, []);
let customers = loadData(KEYS.customers, []);
let currentUser = loadData(KEYS.currentUser, null);

let cart = [];
let isAdmin = sessionStorage.getItem("sph_admin") === "true";

function saveData() {
  localStorage.setItem(KEYS.menu, JSON.stringify(menu));
  localStorage.setItem(KEYS.orders, JSON.stringify(orders));
  localStorage.setItem(KEYS.customers, JSON.stringify(customers));
  localStorage.setItem(KEYS.currentUser, JSON.stringify(currentUser));
}

function money(amount) {
  return "₱" + Number(amount || 0).toFixed(2);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function showMessage(message, type = "success") {
  const banner = $("feedback-banner");
  if (!banner) {
    alert(message);
    return;
  }

  banner.textContent = message;
  banner.className = "feedback-banner " + type;
  banner.style.display = "block";

  setTimeout(() => {
    banner.style.display = "none";
  }, 3500);
}

// ===============================
// NAVIGATION
// ===============================

function showSection(sectionId) {
  document.querySelectorAll(".page-section").forEach(section => {
    section.style.display = "none";
  });

  const selected = $(sectionId);
  if (selected) selected.style.display = "block";

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.section === sectionId
    );
  });

  if (sectionId === "orders-section") renderCustomerOrders();
  if (sectionId === "admin-section") updateAdminScreen();
  if (sectionId === "account-section") updateAccountScreen();
}

document.querySelectorAll(".nav-btn").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.section);
  });
});

// ===============================
// MENU
// ===============================

function renderMenu() {
  const grid = $("menu-grid");
  if (!grid) return;

  const search = $("menu-search")?.value.toLowerCase() || "";
  const category = $("category-filter")?.value || "all";

  const filtered = menu.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search);
    const matchesCategory =
      category === "all" || item.category === category;

    return item.available !== false && matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No menu items found.</p>";
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="menu-card">
      <img src="${escapeHTML(item.photo || "")}" alt="${escapeHTML(item.name)}">
      <div class="menu-card-content">
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <strong>${money(item.price)}</strong>
        <button type="button" onclick="addToCart(${item.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join("");
}

$("menu-search")?.addEventListener("input", renderMenu);
$("category-filter")?.addEventListener("change", renderMenu);

function addToCart(id) {
  const item = menu.find(dish => dish.id === id);
  if (!item) return;

  const existing = cart.find(dish => dish.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      qty: 1
    });
  }

  renderCart();
  showMessage(item.name + " added to cart!");
}

// ===============================
// CART
// ===============================

function renderCart() {
  const cartItems = $("cart-items");
  if (!cartItems) return;

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );
  const packaging = count > 0 ? count * 15 : 0;
  const total = subtotal + packaging;

  if ($("cart-count-badge")) {
    $("cart-count-badge").textContent = count;
  }

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${escapeHTML(item.name)}</strong>
          <p>${money(item.price)} each</p>
        </div>

        <div class="cart-controls">
          <button type="button" onclick="changeQuantity(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button type="button" onclick="changeQuantity(${item.id}, 1)">+</button>
          <button type="button" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    `).join("");
  }

  if ($("cart-subtotal")) $("cart-subtotal").textContent = money(subtotal);
  if ($("cart-packaging")) $("cart-packaging").textContent = money(packaging);
  if ($("cart-total")) $("cart-total").textContent = money(total);
}

function changeQuantity(id, amount) {
  const item = cart.find(dish => dish.id === id);
  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cart = cart.filter(dish => dish.id !== id);
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

// ===============================
// CHECKOUT
// ===============================

$("order-type")?.addEventListener("change", () => {
  const delivery = $("order-type").value === "Delivery";

  if ($("address-group")) {
    $("address-group").style.display = delivery ? "block" : "none";
  }
});

function fillCheckoutDetails() {
  if (!currentUser) return;

  if ($("customer-name")) $("customer-name").value = currentUser.name || "";
  if ($("customer-phone")) $("customer-phone").value = currentUser.phone || "";
  if ($("customer-address")) $("customer-address").value = currentUser.address || "";
}

$("checkout-form")?.addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    showMessage("Please add an item to your cart first.", "error");
    return;
  }

  const name = $("customer-name").value.trim();
  const phone = $("customer-phone").value.trim();
  const type = $("order-type").value;
  const address = $("customer-address")?.value.trim() || "";

  if (!name || !phone) {
    showMessage("Please complete your name and phone number.", "error");
    return;
  }

  if (!/^09\d{9}$/.test(phone)) {
    showMessage("Enter a valid 11-digit phone number starting with 09.", "error");
    return;
  }

  if (type === "Delivery" && !address) {
    showMessage("Please enter your delivery address.", "error");
    return;
  }

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );
  const packaging = count * 15;

  const order = {
    id: "SPH-" + Date.now(),
    customer: name,
    email: currentUser?.email || "",
    phone,
    type,
    address: type === "Delivery" ? address : "",
    items: cart.map(item => ({ ...item })),
    subtotal,
    packaging,
    total: subtotal + packaging,
    spice: $("spice-level")?.value || "Regular",
    notes: $("order-notes")?.value.trim() || "",
    status: "Pending",
    date: new Date().toLocaleString()
  };

  orders.unshift(order);
  saveData();

  cart = [];
  renderCart();
  renderCustomerOrders();
  renderAdminOrders();
  updateAdminStats();

  if ($("confirmation-box")) {
    $("confirmation-box").innerHTML = `
      <h3>Order placed successfully!</h3>
      <p>Your order number is <strong>${escapeHTML(order.id)}</strong></p>
      <p>Status: Pending</p>
      <p>Total: ${money(order.total)}</p>
    `;
    $("confirmation-box").style.display = "block";
  }

  $("checkout-form").reset();
  if ($("address-group")) $("address-group").style.display = "none";

  showMessage("Your order has been placed successfully!");
});

// ===============================
// CUSTOMER ACCOUNT
// ===============================

function updateAccountScreen() {
  if (currentUser) {
    if ($("customer-logged-in-card")) {
      $("customer-logged-in-card").style.display = "block";
    }

    if ($("customer-auth-wrapper")) {
      $("customer-auth-wrapper").style.display = "none";
    }

    if ($("logged-in-summary")) {
      $("logged-in-summary").innerHTML = `
        <h3>Welcome, ${escapeHTML(currentUser.name)}!</h3>
        <p>${escapeHTML(currentUser.email)}</p>
      `;
    }
  } else {
    if ($("customer-logged-in-card")) {
      $("customer-logged-in-card").style.display = "none";
    }

    if ($("customer-auth-wrapper")) {
      $("customer-auth-wrapper").style.display = "block";
    }
  }
}

$("customer-register-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const name = $("reg-name").value.trim();
  const email = $("reg-email").value.trim().toLowerCase();
  const phone = $("reg-phone").value.trim();
  const address = $("reg-address").value.trim();
  const password = $("reg-password").value;

  if (!name || !email || !phone || !password) {
    showMessage("Please complete all required fields.", "error");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  if (!/^09\d{9}$/.test(phone)) {
    showMessage("Enter a valid 11-digit phone number starting with 09.", "error");
    return;
  }

  if (password.length < 6) {
    showMessage("Password must contain at least 6 characters.", "error");
    return;
  }

  const existing = customers.find(user => user.email === email);

  if (existing) {
    showMessage("This email is already registered. Please log in.", "error");
    return;
  }

  const newCustomer = {
    id: Date.now(),
    name,
    email,
    phone,
    address,
    password
  };

  customers.push(newCustomer);
  currentUser = { ...newCustomer };

  saveData();
  updateAccountScreen();
  fillCheckoutDetails();

  $("customer-register-form").reset();

  showMessage("Account created successfully! You are now logged in.");
});

$("customer-login-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const email = $("login-email").value.trim().toLowerCase();
  const password = $("login-password").value;

  if (!email || !password) {
    showMessage("Please enter your email and password.", "error");
    return;
  }

  const customer = customers.find(user =>
    user.email === email && user.password === password
  );

  if (!customer) {
    showMessage("Incorrect email or password.", "error");
    return;
  }

  currentUser = { ...customer };

  saveData();
  updateAccountScreen();
  fillCheckoutDetails();
  renderCustomerOrders();

  $("customer-login-form").reset();

  showMessage("Login successful! Welcome back.");
});

$("customer-logout-btn")?.addEventListener("click", () => {
  if (!confirm("Are you sure you want to log out?")) return;

  currentUser = null;
  saveData();

  updateAccountScreen();
  renderCustomerOrders();

  showMessage("You have logged out.");
});

$("go-order-btn")?.addEventListener("click", () => {
  showSection("menu-section");
});

// ===============================
// CUSTOMER ORDERS
// ===============================

function renderCustomerOrders() {
  const tbody = $("customer-orders-tbody");
  if (!tbody) return;

  if (!currentUser) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6">Please log in to view your orders.</td>
      </tr>
    `;
    return;
  }

  const search = $("customer-order-search")?.value.toLowerCase() || "";

  const myOrders = orders.filter(order =>
    order.email === currentUser.email
  ).filter(order =>
    order.id.toLowerCase().includes(search) ||
    order.status.toLowerCase().includes(search)
  );

  if (myOrders.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6">No orders found.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = myOrders.map(order => `
    <tr>
      <td>${escapeHTML(order.id)}</td>
      <td>${escapeHTML(order.date)}</td>
      <td>${money(order.total)}</td>
      <td>${escapeHTML(order.status)}</td>
      <td>${escapeHTML(order.type)}</td>
      <td>
        ${order.status === "Pending"
          ? `<button type="button" onclick="cancelCustomerOrder('${order.id}')">Cancel</button>`
          : "—"}
      </td>
    </tr>
  `).join("");
}

$("customer-order-search")?.addEventListener("input", renderCustomerOrders);

function cancelCustomerOrder(id) {
  const order = orders.find(item => item.id === id);

  if (!order || order.status !== "Pending") {
    showMessage("This order can no longer be cancelled.", "error");
    return;
  }

  if (!confirm("Do you want to cancel this order?")) return;

  order.status = "Cancelled";

  saveData();
  renderCustomerOrders();
  renderAdminOrders();
  updateAdminStats();

  showMessage("Order cancelled successfully.");
}

// ===============================
// ADMIN LOGIN
// ===============================

$("admin-login-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const username = $("admin-username").value.trim();
  const password = $("admin-password").value;

  if (username === "admin" && password === "sizzling123") {
    isAdmin = true;
    sessionStorage.setItem("sph_admin", "true");

    updateAdminScreen();
    showMessage("Admin login successful!");
  } else {
    showMessage("Incorrect admin username or password.", "error");
  }

  $("admin-login-form").reset();
});

$("admin-logout-btn")?.addEventListener("click", () => {
  if (!confirm("Are you sure you want to log out?")) return;

  isAdmin = false;
  sessionStorage.removeItem("sph_admin");

  updateAdminScreen();
  showMessage("Admin logged out.");
});

function updateAdminScreen() {
  if ($("admin-login-card")) {
    $("admin-login-card").style.display = isAdmin ? "none" : "block";
  }

  if ($("admin-dashboard")) {
    $("admin-dashboard").style.display = isAdmin ? "block" : "none";
  }

  if (isAdmin) {
    renderAdminOrders();
    renderAdminMenu();
    updateAdminStats();
  }
}

// ===============================
// ADMIN DASHBOARD
// ===============================

function updateAdminStats() {
  const stats = $("admin-stats");
  if (!stats) return;

  const total = orders.length;
  const pending = orders.filter(o => o.status === "Pending").length;
  const completed = orders.filter(o => o.status === "Completed").length;
  const sales = orders
    .filter(o => o.status === "Completed")
    .reduce((sum, o) => sum + o.total, 0);

  stats.innerHTML = `
    <div class="stat-card">
      <h3>${total}</h3>
      <p>Total Orders</p>
    </div>
    <div class="stat-card">
      <h3>${pending}</h3>
      <p>Pending Orders</p>
    </div>
    <div class="stat-card">
      <h3>${completed}</h3>
      <p>Completed Orders</p>
    </div>
    <div class="stat-card">
      <h3>${money(sales)}</h3>
      <p>Total Sales</p>
    </div>
  `;
}

function renderAdminOrders() {
  const tbody = $("admin-orders-tbody");
  if (!tbody) return;

  const search = $("admin-order-search")?.value.toLowerCase() || "";
  const status = $("admin-status-filter")?.value || "all";

  const filtered = orders.filter(order => {
    const matchesSearch =
      order.id.toLowerCase().includes(search) ||
      order.customer.toLowerCase().includes(search) ||
      order.phone.includes(search);

    const matchesStatus =
      status === "all" || order.status === status;

    return matchesSearch && matchesStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7">No orders found.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(order => `
    <tr>
      <td>${escapeHTML(order.id)}</td>
      <td>${escapeHTML(order.customer)}</td>
      <td>${money(order.total)}</td>
      <td>${escapeHTML(order.status)}</td>
      <td>${escapeHTML(order.date)}</td>
      <td>
        <select onchange="changeOrderStatus('${order.id}', this.value)">
          <option value="Pending" ${order.status === "Pending" ? "selected" : ""}>Pending</option>
          <option value="Preparing" ${order.status === "Preparing" ? "selected" : ""}>Preparing</option>
          <option value="Completed" ${order.status === "Completed" ? "selected" : ""}>Completed</option>
          <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
        </select>
      </td>
      <td>
        <button type="button" onclick="deleteOrder('${order.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

$("admin-order-search")?.addEventListener("input", renderAdminOrders);
$("admin-status-filter")?.addEventListener("change", renderAdminOrders);

function changeOrderStatus(id, newStatus) {
  const order = orders.find(item => item.id === id);
  if (!order) return;

  order.status = newStatus;

  saveData();
  renderAdminOrders();
  renderCustomerOrders();
  updateAdminStats();

  showMessage("Order status updated.");
}

function deleteOrder(id) {
  if (!confirm("Are you sure you want to delete this order?")) return;

  orders = orders.filter(order => order.id !== id);

  saveData();
  renderAdminOrders();
  renderCustomerOrders();
  updateAdminStats();

  showMessage("Order deleted successfully.");
}

// ===============================
// ADMIN MENU MANAGEMENT
// ===============================

function renderAdminMenu() {
  const list = $("admin-menu-list");
  if (!list) return;

  if (menu.length === 0) {
    list.innerHTML = "<p>No menu items available.</p>";
    return;
  }

  list.innerHTML = menu.map(item => `
    <div class="admin-menu-item">
      <span>
        <strong>${escapeHTML(item.name)}</strong>
        - ${money(item.price)}
      </span>
      <button type="button" onclick="deleteMenuItem(${item.id})">
        Delete
      </button>
    </div>
  `).join("");
}

$("add-menu-form")?.addEventListener("submit", event => {
  event.preventDefault();

  if (!isAdmin) return;

  const name = $("new-dish-name").value.trim();
  const category = $("new-dish-category").value;
  const price = Number($("new-dish-price").value);
  const description = $("new-dish-desc").value.trim();

  if (!name || !category || !price || price <= 0) {
    showMessage("Please enter valid menu details.", "error");
    return;
  }

  menu.push({
    id: Date.now(),
    name,
    category,
    price,
    description,
    photo: "",
    available: true
  });

  saveData();

  $("add-menu-form").reset();

  renderMenu();
  renderAdminMenu();

  showMessage("New menu item added successfully.");
});

function deleteMenuItem(id) {
  if (!isAdmin) return;

  if (!confirm("Delete this menu item?")) return;

  menu = menu.filter(item => item.id !== id);

  saveData();
  renderMenu();
  renderAdminMenu();

  showMessage("Menu item deleted.");
}

// ===============================
// EXPORT DATA
// ===============================

$("export-json-btn")?.addEventListener("click", () => {
  if (!isAdmin) return;

  const data = {
    menu,
    orders,
    customers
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

  showMessage("Backup exported successfully.");
});

// ===============================
// IMPORT DATA
// ===============================

$("import-json-input")?.addEventListener("change", event => {
  if (!isAdmin) return;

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
        throw new Error("Invalid backup file.");
      }

      if (!confirm("Import this backup? Current saved data will be replaced.")) {
        event.target.value = "";
        return;
      }

      menu = data.menu;
      orders = data.orders;
      customers = data.customers;

      saveData();

      renderMenu();
      renderAdminMenu();
      renderAdminOrders();
      renderCustomerOrders();
      updateAdminStats();

      showMessage("Backup imported successfully.");
    } catch {
      showMessage("Invalid JSON backup file.", "error");
    }

    event.target.value = "";
  };

  reader.readAsText(file);
});

// ===============================
// RESET DEMO DATA
// ===============================

$("reset-demo-btn")?.addEventListener("click", () => {
  if (!isAdmin) return;

  if (!confirm("Reset all menu items, orders, and customer accounts?")) {
    return;
  }

  menu = [...defaultMenu];
  orders = [];
  customers = [];
  currentUser = null;
  cart = [];

  saveData();

  renderMenu();
  renderCart();
  renderAdminMenu();
  renderAdminOrders();
  renderCustomerOrders();
  updateAdminStats();
  updateAccountScreen();

  showMessage("Demo data has been reset.");
});

// ===============================
// INITIAL LOAD
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  renderCart();
  updateAccountScreen();
  updateAdminScreen();
  fillCheckoutDetails();

  if ($("address-group")) {
    $("address-group").style.display =
      $("order-type")?.value === "Delivery" ? "block" : "none";
  }

  if ($("confirmation-box")) {
    $("confirmation-box").style.display = "none";
  }
});
