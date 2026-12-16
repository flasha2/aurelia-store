// script.js — Connected to Node.js / Express / MongoDB API
const API_BASE = window.location.protocol === "file:" ? "http://localhost:5000/api" : "/api";

// =========================================================
// APPLICATION STATE
// =========================================================
const state = {
  theme: localStorage.getItem("aurelia_theme") || "light",
  cart: JSON.parse(localStorage.getItem("aurelia_cart") || "[]"),
  products: [],
  orders: [],
  activeProductId: null,
  activeCategory: "All"
};

// =========================================================
// UTILITIES
// =========================================================
const formatPrice = (num) =>
  `$${Number(num).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function saveLocalState() {
  localStorage.setItem("aurelia_theme", state.theme);
  localStorage.setItem("aurelia_cart", JSON.stringify(state.cart));
}

// =========================================================
// THEME MANAGEMENT (LIGHT / DARK)
// =========================================================
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  saveLocalState();
}

document.getElementById("themeToggle").addEventListener("click", () => {
  applyTheme(state.theme === "light" ? "dark" : "light");
});

// =========================================================
// API HELPERS
// =========================================================
async function fetchProducts(category = "All") {
  const query = category && category !== "All" ? `?category=${encodeURIComponent(category)}` : "";
  const res = await fetch(`${API_BASE}/products${query}`);
  if (!res.ok) throw new Error("Failed to load products from server");
  return await res.json();
}

async function fetchProductById(id) {
  const res = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error("Product not found");
  return await res.json();
}

async function fetchOrders() {
  const res = await fetch(`${API_BASE}/orders`);
  if (!res.ok) throw new Error("Failed to load orders from server");
  return await res.json();
}

// =========================================================
// ROUTING (MULTI-PAGE NAVIGATION)
// =========================================================
async function navigateTo(route, productId = null, category = null) {
  const validRoutes = ["home", "shop", "product", "manage", "cart", "about", "orders"];
  const target = validRoutes.includes(route) ? route : "home";

  document.querySelectorAll(".page-section").forEach((sec) => sec.classList.remove("active"));
  document.getElementById(`page-${target}`).classList.add("active");

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === target);
  });

  document.getElementById("mobileNav").classList.remove("open");

  if (target === "home") {
    await renderFeaturedProducts();
  }

  if (target === "shop") {
    if (category) state.activeCategory = category;
    updateCategoryPills();
    await renderShopCatalog(state.activeCategory);
  }

  if (target === "product") {
    const idToLoad = productId || state.activeProductId || (state.products[0] && state.products[0]._id);
    if (idToLoad) {
      state.activeProductId = idToLoad;
      await renderProductDetail(idToLoad);
    }
  }

  if (target === "manage") {
    await renderManageInventory();
  }

  if (target === "cart") {
    await renderCart();
  }

  if (target === "orders") {
    await renderOrders();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const routeEl = e.target.closest("[data-route]");
  if (routeEl) {
    e.preventDefault();
    navigateTo(routeEl.dataset.route, routeEl.dataset.productId || null, routeEl.dataset.category || null);
  }
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("mobileNav").classList.toggle("open");
});

// =========================================================
// PRODUCT CARD RENDERER
// =========================================================
function createProductCardHTML(product) {
  return `
    <article class="product-card">
      <div class="product-card-img-wrap" data-route="product" data-product-id="${product._id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-card-body">
        <span class="product-cat">${product.category}</span>
        <h3 class="product-title" data-route="product" data-product-id="${product._id}">${product.name}</h3>
        <div class="product-meta">
          <span class="product-price">${formatPrice(product.price)}</span>
          <span class="product-rating">★ ${product.rating}</span>
        </div>
        <div class="product-actions">
          <button type="button" class="btn btn-outline" data-route="product" data-product-id="${product._id}">Details</button>
          <button type="button" class="btn btn-primary" onclick="addToCart('${product._id}', 1)">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

async function renderFeaturedProducts() {
  const grid = document.getElementById("featuredProductsGrid");
  try {
    const products = await fetchProducts("All");
    state.products = products;
    if (!state.activeProductId && products.length > 0) {
      state.activeProductId = products[0]._id;
    }
    grid.innerHTML = products.slice(0, 4).map(createProductCardHTML).join("");
  } catch (err) {
    grid.innerHTML = `<p class="result-count">Unable to load featured products. Ensure the backend server is running.</p>`;
  }
}

function updateCategoryPills() {
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filterCat === state.activeCategory);
  });
}

document.getElementById("categoryFilterBar").addEventListener("click", async (e) => {
  const pill = e.target.closest("[data-filter-cat]");
  if (!pill) return;
  state.activeCategory = pill.dataset.filterCat;
  updateCategoryPills();
  await renderShopCatalog(state.activeCategory);
});

async function renderShopCatalog(category = "All") {
  const grid = document.getElementById("shopProductsGrid");
  const countEl = document.getElementById("shopResultCount");
  try {
    const products = await fetchProducts(category);
    if (category === "All") state.products = products;
    countEl.textContent = `Showing ${products.length} object${products.length === 1 ? "" : "s"}`;
    grid.innerHTML = products.length
      ? products.map(createProductCardHTML).join("")
      : `<div class="empty-state"><h3>No objects found in this category</h3></div>`;
  } catch (err) {
    countEl.textContent = "";
    grid.innerHTML = `<p class="result-count">Error loading catalog from API.</p>`;
  }
}

// =========================================================
// PRODUCT DETAIL VIEW (GET /api/products/:id)
// =========================================================
let detailQty = 1;

async function renderProductDetail(productId) {
  const container = document.getElementById("productDetailContainer");
  detailQty = 1;

  try {
    const product = await fetchProductById(productId);

    container.innerHTML = `
      <div>
        <img src="${product.image}" alt="${product.name}" class="detail-img" />
      </div>
      <div class="detail-info">
        <p class="eyebrow">${product.category} • ${product.tag}</p>
        <h1>${product.name}</h1>
        <p class="detail-price">${formatPrice(product.price)}</p>
        <p class="detail-desc">${product.description}</p>
        <ul class="detail-specs">
          <li><span>Material</span><strong>${product.material}</strong></li>
          <li><span>Dimensions</span><strong>${product.dimensions}</strong></li>
          <li><span>Estimated Dispatch</span><strong>${product.leadTime}</strong></li>
          <li><span>Client Rating</span><strong>★ ${product.rating} / 5.0</strong></li>
        </ul>
        <div class="detail-controls">
          <div class="qty-control">
            <button type="button" onclick="adjustDetailQty(-1)">−</button>
            <span id="detailQtyVal">1</span>
            <button type="button" onclick="adjustDetailQty(1)">+</button>
          </div>
          <button type="button" class="btn btn-primary" onclick="addToCart('${product._id}', detailQty)">Add to Cart</button>
        </div>
      </div>
    `;

    const allProducts = state.products.length ? state.products : await fetchProducts("All");
    const related = allProducts.filter((p) => p._id !== product._id).slice(0, 4);
    document.getElementById("relatedProductsGrid").innerHTML = related.map(createProductCardHTML).join("");
  } catch (err) {
    container.innerHTML = `<div class="empty-state"><h3>Product not found</h3><button type="button" class="btn btn-primary" data-route="shop">Back to Shop</button></div>`;
  }
}

function adjustDetailQty(delta) {
  detailQty = Math.max(1, detailQty + delta);
  const el = document.getElementById("detailQtyVal");
  if (el) el.textContent = detailQty;
}

// =========================================================
// MANAGE CATALOG PAGE (POST / PUT / DELETE /api/products)
// =========================================================
async function renderManageInventory() {
  const listEl = document.getElementById("manageProductsList");
  const badgeEl = document.getElementById("manageCountBadge");

  try {
    const products = await fetchProducts("All");
    state.products = products;
    badgeEl.textContent = `${products.length} Object${products.length === 1 ? "" : "s"}`;

    if (!products.length) {
      listEl.innerHTML = `<div class="empty-state"><h3>No products in database</h3><p>Use the form to add your first item.</p></div>`;
      return;
    }

    listEl.innerHTML = products
      .map(
        (p) => `
        <div class="manage-item">
          <img src="${p.image}" alt="${p.name}" />
          <div class="manage-item-info">
            <h3>${p.name}</h3>
            <p>${p.category} • <strong>${formatPrice(p.price)}</strong> • ${p.material}</p>
          </div>
          <div class="manage-item-actions">
            <button type="button" class="btn btn-outline" onclick="startEditProduct('${p._id}')">Edit</button>
            <button type="button" class="btn btn-outline btn-danger" onclick="deleteProduct('${p._id}')">Delete</button>
          </div>
        </div>
      `
      )
      .join("");
  } catch (err) {
    listEl.innerHTML = `<p class="result-count">Failed to load inventory from server.</p>`;
  }
}

function resetManageForm() {
  document.getElementById("manageProductForm").reset();
  document.getElementById("manageProductId").value = "";
  document.getElementById("manageTag").value = "Featured";
  document.getElementById("manageRating").value = "4.8";
  document.getElementById("manageLeadTime").value = "3–5 Business Days";
  document.getElementById("manageFormTitle").textContent = "Add New Object";
  document.getElementById("manageSubmitBtn").textContent = "Add Product";
  document.getElementById("manageCancelEditBtn").style.display = "none";
}

function startEditProduct(id) {
  const product = state.products.find((p) => p._id === id);
  if (!product) return;

  document.getElementById("manageProductId").value = product._id;
  document.getElementById("manageName").value = product.name;
  document.getElementById("manageCategory").value = product.category;
  document.getElementById("managePrice").value = product.price;
  document.getElementById("manageTag").value = product.tag || "";
  document.getElementById("manageRating").value = product.rating ?? 4.8;
  document.getElementById("manageMaterial").value = product.material;
  document.getElementById("manageDimensions").value = product.dimensions;
  document.getElementById("manageLeadTime").value = product.leadTime || "";
  document.getElementById("manageImage").value = product.image;
  document.getElementById("manageDescription").value = product.description;

  document.getElementById("manageFormTitle").textContent = `Edit: ${product.name}`;
  document.getElementById("manageSubmitBtn").textContent = "Save Changes";
  document.getElementById("manageCancelEditBtn").style.display = "inline-flex";
  document.getElementById("manageFormTitle").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("manageCancelEditBtn").addEventListener("click", resetManageForm);

document.getElementById("manageProductForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = document.getElementById("manageProductId").value.trim();

  const payload = {
    name: document.getElementById("manageName").value.trim(),
    category: document.getElementById("manageCategory").value,
    price: Number(document.getElementById("managePrice").value),
    tag: document.getElementById("manageTag").value.trim() || "Featured",
    rating: Number(document.getElementById("manageRating").value) || 4.8,
    material: document.getElementById("manageMaterial").value.trim(),
    dimensions: document.getElementById("manageDimensions").value.trim(),
    leadTime: document.getElementById("manageLeadTime").value.trim() || "3–5 Business Days",
    image: document.getElementById("manageImage").value.trim(),
    description: document.getElementById("manageDescription").value.trim()
  };

  try {
    const url = editId ? `${API_BASE}/products/${encodeURIComponent(editId)}` : `${API_BASE}/products`;
    const method = editId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Failed to save product");
      return;
    }

    showToast(editId ? `Updated "${data.name}"` : `Added "${data.name}" to catalog`);
    resetManageForm();
    await renderManageInventory();
  } catch (err) {
    showToast("Network error while saving product");
  }
});

async function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this object from the catalog?")) return;

  try {
    const res = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`, {
      method: "DELETE"
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Failed to delete product");
      return;
    }

    state.cart = state.cart.filter((item) => item.id !== id);
    saveLocalState();
    updateCartBadge();
    showToast("Object deleted from database");
    await renderManageInventory();
  } catch (err) {
    showToast("Network error while deleting product");
  }
}

// =========================================================
// CART & GUEST CHECKOUT LOGIC (POST /api/orders)
// =========================================================
function updateCartBadge() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartBadge").textContent = totalQty;
}

function addToCart(productId, qty = 1) {
  const product = state.products.find((p) => p._id === productId);
  const existing = state.cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }

  saveLocalState();
  updateCartBadge();
  showToast(`Added "${product ? product.name : "Item"}" to cart`);
}

async function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveLocalState();
  updateCartBadge();
  await renderCart();
}

async function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveLocalState();
  updateCartBadge();
  await renderCart();
}

async function renderCart() {
  const container = document.getElementById("cartItemsContainer");

  if (!state.products.length) {
    try {
      state.products = await fetchProducts("All");
    } catch (err) {
      // ignore if offline
    }
  }

  // Filter out cart items whose products no longer exist in DB
  state.cart = state.cart.filter((entry) => state.products.some((p) => p._id === entry.id));
  saveLocalState();
  updateCartBadge();

  if (!state.cart.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Your cart is empty</h3>
        <p>Explore our curated furniture, lighting, and decor to begin your guest order.</p>
        <button type="button" class="btn btn-primary" data-route="shop">Browse Catalog</button>
      </div>
    `;
  } else {
    container.innerHTML = state.cart
      .map((entry) => {
        const p = state.products.find((prod) => prod._id === entry.id);
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" />
            <div class="cart-item-info">
              <h3>${p.name}</h3>
              <p>${p.material} • ${formatPrice(p.price)} each</p>
              <div class="qty-control">
                <button type="button" onclick="updateCartQty('${p._id}', -1)">−</button>
                <span>${entry.qty}</span>
                <button type="button" onclick="updateCartQty('${p._id}', 1)">+</button>
              </div>
            </div>
            <div class="cart-item-right">
              <strong>${formatPrice(p.price * entry.qty)}</strong>
              <button type="button" class="remove-btn" onclick="removeFromCart('${p._id}')">Remove</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const total = state.cart.reduce((sum, entry) => {
    const p = state.products.find((prod) => prod._id === entry.id);
    return sum + (p ? p.price * entry.qty : 0);
  }, 0);

  document.getElementById("summarySubtotal").textContent = formatPrice(total);
  document.getElementById("summaryTotal").textContent = formatPrice(total);
}

document.getElementById("checkoutForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!state.cart.length) {
    showToast("Add items to your cart before placing an order.");
    return;
  }

  const orderedItems = state.cart.map((entry) => {
    const p = state.products.find((prod) => prod._id === entry.id);
    return {
      productId: p._id,
      name: p.name,
      qty: entry.qty,
      lineTotal: p.price * entry.qty
    };
  });

  const payload = {
    customerName: document.getElementById("checkoutName").value.trim(),
    customerEmail: document.getElementById("checkoutEmail").value.trim(),
    address: document.getElementById("checkoutAddress").value.trim(),
    payment: document.getElementById("checkoutPayment").value,
    itemsList: orderedItems
  };

  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const newOrder = await res.json();
    if (!res.ok) {
      showToast(newOrder.error || "Could not place order");
      return;
    }

    state.cart = [];
    saveLocalState();
    updateCartBadge();
    e.target.reset();
    await renderCart();
    showToast(`Guest order ${newOrder.orderCode} saved to database!`);
    await navigateTo("orders");
  } catch (err) {
    showToast("Network error while placing order");
  }
});

// =========================================================
// ORDERS ORDERED (GET /api/orders) & NEWSLETTER
// =========================================================
async function renderOrders() {
  const badge = document.getElementById("ordersCountBadge");
  const list = document.getElementById("ordersList");

  try {
    const orders = await fetchOrders();
    state.orders = orders;
    badge.textContent = `${orders.length} ${orders.length === 1 ? "Order" : "Orders"}`;

    if (!orders.length) {
      list.innerHTML = `
        <div class="empty-state">
          <h3>No orders placed yet</h3>
          <p>Items you purchase via guest checkout will appear here.</p>
          <button type="button" class="btn btn-primary" data-route="shop">Start Shopping</button>
        </div>
      `;
      return;
    }

    list.innerHTML = orders
      .map((o) => {
        const formattedDate = new Date(o.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        });
        return `
        <div class="order-row">
          <div class="order-row-top">
            <div>
              <strong>${o.orderCode}</strong>
              <p>${formattedDate} • ${o.itemsCount} item(s)</p>
            </div>
            <div style="text-align:right;">
              <strong>${formatPrice(o.total)}</strong>
              <p>${o.status}</p>
            </div>
          </div>
          ${
            o.itemsList && o.itemsList.length
              ? `<ul class="order-items-list">
                  ${o.itemsList
                    .map((item) => `<li><span>${item.qty} × ${item.name}</span><span>${formatPrice(item.lineTotal)}</span></li>`)
                    .join("")}
                 </ul>`
              : ""
          }
          <div class="order-meta-footer">
            <span><strong>Guest:</strong> ${o.customerName}</span>
            <span><strong>Email:</strong> ${o.customerEmail}</span>
            <span><strong>Ship to:</strong> ${o.address}</span>
            <span><strong>Payment:</strong> ${o.payment}</span>
          </div>
        </div>
      `;
      })
      .join("");
  } catch (err) {
    list.innerHTML = `<p class="result-count">Unable to load orders from server.</p>`;
  }
}

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("newsletterEmail").value = "";
  showToast("Subscribed to the Aurelia Journal!");
});

// =========================================================
// INITIALIZE APP
// =========================================================
(async function initApp() {
  applyTheme(state.theme);
  updateCartBadge();
  await renderFeaturedProducts();
  await renderShopCatalog("All");
  await renderOrders();
})();
