'use strict';

// ── Products ──
const PRODUCTS = [
  {
    id: 1, name: "Natural Wood", tagline: "Warm, minimal, timeless", price: 1999,
    category: "wood", style: "natural",
    description: "Handcrafted from sustainably sourced pine with a natural oil finish. Perfect for farmhouse and modern rustic interiors. Each frame captures the unique character of the wood grain.",
    features: ["Sustainably sourced pine", "Natural oil finish", "Handcrafted", "Available in 5 sizes"],
    sizes: ["4×6", "5×7", "8×10", "11×14", "16×20"],
    priceMap: { "4×6": 1999, "5×7": 2499, "8×10": 3299, "11×14": 4499, "16×20": 5999 },
    cssClass: "frame-natural-wood", rating: 4.8, reviews: 124, badge: "Best Seller",
  },
  {
    id: 2, name: "Matte Black", tagline: "Bold gallery-inspired finish", price: 2499,
    category: "metal", style: "modern",
    description: "Sleek powder-coated aluminum with a flawless matte black finish. Inspired by high-end gallery walls. Makes any photo look like an exhibition piece.",
    features: ["Powder-coated aluminum", "Matte finish", "Gallery-quality", "Magnetic back"],
    sizes: ["4×6", "5×7", "8×10", "11×14", "16×20"],
    priceMap: { "4×6": 2499, "5×7": 3099, "8×10": 3999, "11×14": 5299, "16×20": 6999 },
    cssClass: "frame-matte-black", rating: 4.9, reviews: 89, badge: "Gallery Pick",
  },
  {
    id: 3, name: "White Premium", tagline: "Bright and modern aesthetic", price: 2199,
    category: "classic", style: "modern",
    description: "Clean white lacquer finish on solid MDF. The perfect neutral to make your photos pop in any space. UV-protective glass prevents fading for decades.",
    features: ["Solid MDF core", "White lacquer finish", "UV-protective glass", "Wall & tabletop ready"],
    sizes: ["4×6", "5×7", "8×10", "11×14", "16×20"],
    priceMap: { "4×6": 2199, "5×7": 2799, "8×10": 3499, "11×14": 4799, "16×20": 6299 },
    cssClass: "frame-white-premium", rating: 4.7, reviews: 156, badge: "Top Rated",
  },
  {
    id: 4, name: "Golden Edge", tagline: "Elegant statement style", price: 3499,
    category: "metal", style: "luxury",
    description: "24K gold-plated edge detailing on solid brass. A statement piece that transforms any wall into art. Comes with a certificate of authenticity.",
    features: ["Solid brass base", "24K gold plating", "Museum-quality glass", "Certificate of authenticity"],
    sizes: ["4×6", "5×7", "8×10", "11×14", "16×20"],
    priceMap: { "4×6": 3499, "5×7": 4299, "8×10": 5499, "11×14": 7299, "16×20": 9999 },
    cssClass: "frame-golden-edge", rating: 4.9, reviews: 67, badge: "Luxury",
  },
  {
    id: 5, name: "Rustic Walnut", tagline: "Rich, deep, character-filled", price: 2699,
    category: "wood", style: "rustic",
    description: "Solid American walnut with visible grain and a hand-rubbed wax finish. Every frame is one of a kind. Aged brass hardware adds the perfect accent.",
    features: ["Solid American walnut", "Hand-rubbed wax", "Unique grain pattern", "Aged brass hardware"],
    sizes: ["4×6", "5×7", "8×10", "11×14", "16×20"],
    priceMap: { "4×6": 2699, "5×7": 3299, "8×10": 4299, "11×14": 5799, "16×20": 7699 },
    cssClass: "frame-rustic-walnut", rating: 4.8, reviews: 93, badge: null,
  },
  {
    id: 6, name: "Brushed Silver", tagline: "Clean, contemporary cool", price: 2999,
    category: "metal", style: "modern",
    description: "Brushed aluminum with a cool silver tone. Minimalist hardware with maximum impact. Scratch-resistant anodized finish for lasting beauty.",
    features: ["Brushed aluminum", "Anodized finish", "Scratch-resistant", "Cable hanging system"],
    sizes: ["4×6", "5×7", "8×10", "11×14", "16×20"],
    priceMap: { "4×6": 2999, "5×7": 3599, "8×10": 4699, "11×14": 6199, "16×20": 8199 },
    cssClass: "frame-brushed-silver", rating: 4.6, reviews: 45, badge: "New",
  },
  {
    id: 7, name: "Rose Gold", tagline: "Soft luxury, bold presence", price: 3799,
    category: "metal", style: "luxury",
    description: "Rose gold PVD-coated stainless steel. The softest luxury statement for your favorite moments. Anti-tarnish coating ensures lifelong beauty. Gift box included.",
    features: ["Stainless steel base", "PVD rose gold coat", "Anti-tarnish", "Gift box included"],
    sizes: ["4×6", "5×7", "8×10", "11×14", "16×20"],
    priceMap: { "4×6": 3799, "5×7": 4699, "8×10": 5999, "11×14": 7999, "16×20": 10499 },
    cssClass: "frame-rose-gold", rating: 4.9, reviews: 38, badge: "Gift Favorite",
  },
  {
    id: 8, name: "Dark Mahogany", tagline: "Timeless, heirloom-quality", price: 2799,
    category: "wood", style: "classic",
    description: "Philippine mahogany with a deep espresso stain and hand-carved molding. Built to last generations — an heirloom you'll be proud to pass down.",
    features: ["Philippine mahogany", "Hand-carved molding", "Espresso finish", "Heirloom quality"],
    sizes: ["4×6", "5×7", "8×10", "11×14", "16×20"],
    priceMap: { "4×6": 2799, "5×7": 3399, "8×10": 4399, "11×14": 5899, "16×20": 7799 },
    cssClass: "frame-dark-mahogany", rating: 4.7, reviews: 71, badge: null,
  },
];

// ── Shipping & Tax constants ──
const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING = 99;
const EXPRESS_SHIPPING = 499;
const GST_RATE = 0.18;

// ── Cart ──
const Cart = {
  get() { return JSON.parse(localStorage.getItem('mby_cart') || '[]'); },
  save(cart) { localStorage.setItem('mby_cart', JSON.stringify(cart)); },
  add(productId, size, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const cart = this.get();
    const key = `${productId}-${size}`;
    const existing = cart.find(i => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ key, productId, name: product.name, cssClass: product.cssClass, size, price: product.priceMap[size], qty });
    }
    this.save(cart);
    updateCartBadge();
    showToast(`${product.name} added to cart!`, 'success');
  },
  remove(key) {
    this.save(this.get().filter(i => i.key !== key));
    updateCartBadge();
  },
  update(key, qty) {
    const cart = this.get();
    const item = cart.find(i => i.key === key);
    if (item) item.qty = Math.max(1, qty);
    this.save(cart);
    updateCartBadge();
  },
  clear() { localStorage.removeItem('mby_cart'); updateCartBadge(); },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); },
  subtotal() { return this.get().reduce((s, i) => s + i.price * i.qty, 0); },
};

// ── Auth ──
const Auth = {
  getUser() { return JSON.parse(localStorage.getItem('mby_user') || 'null'); },
  isLoggedIn() { return !!this.getUser(); },
  login(email, password) {
    const users = JSON.parse(localStorage.getItem('mby_users') || '[]');
    const user = users.find(u => u.email === email && u.password === btoa(password));
    if (!user) return false;
    const { password: _p, ...safe } = user;
    localStorage.setItem('mby_user', JSON.stringify(safe));
    return true;
  },
  register(name, email, password) {
    const users = JSON.parse(localStorage.getItem('mby_users') || '[]');
    if (users.find(u => u.email === email)) return false;
    const newUser = { name, email, password: btoa(password), createdAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('mby_users', JSON.stringify(users));
    const { password: _p, ...safe } = newUser;
    localStorage.setItem('mby_user', JSON.stringify(safe));
    return true;
  },
  logout() { localStorage.removeItem('mby_user'); window.location.href = 'index.html'; },
};

// ── Utilities ──
function getUrlParam(name) { return new URLSearchParams(window.location.search).get(name); }

function formatPrice(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

function showToast(msg, type = 'default') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  const icons = { success: '✓', error: '✕', default: 'ℹ' };
  t.innerHTML = `<span>${icons[type] || 'ℹ'}</span> ${msg}`;
  container.appendChild(t);
  setTimeout(() => {
    t.style.cssText = 'transition:.25s ease;opacity:0;transform:translateY(8px);';
    setTimeout(() => t.remove(), 250);
  }, 3000);
}

function updateCartBadge() {
  const count = Cart.count();
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = count;
    b.classList.toggle('hidden', count === 0);
  });
  const user = Auth.getUser();
  document.querySelectorAll('.user-display').forEach(el => {
    el.textContent = user ? user.name.split(' ')[0] : 'Login';
  });
}

function handleUserBtn() {
  if (Auth.isLoggedIn()) {
    const user = Auth.getUser();
    if (confirm(`Signed in as ${user.name}.\n\nSign out?`)) Auth.logout();
  } else {
    window.location.href = 'login.html';
  }
}

function toggleMobileMenu() {
  const nav = document.getElementById('mobile-nav');
  if (nav) nav.style.display = nav.style.display === 'none' ? 'block' : 'none';
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = (rating % 1) >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

function getBadgeClass(badge) {
  const map = { 'Best Seller': 'badge-green', 'Gallery Pick': 'badge-dark', 'Top Rated': 'badge-green', 'Luxury': 'badge-gold', 'New': 'badge-new', 'Gift Favorite': 'badge-gold' };
  return map[badge] || 'badge-dark';
}

function renderProductCard(product) {
  const badgeHTML = product.badge
    ? `<div class="product-badge"><span class="badge ${getBadgeClass(product.badge)}">${product.badge}</span></div>` : '';
  return `
  <article class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
    <div class="product-thumb">
      <div class="${product.cssClass}">
        <div class="product-frame-preview"><div class="product-frame-inner"></div></div>
      </div>
      ${badgeHTML}
      <div class="product-quick-actions">
        <button class="btn btn-light btn-sm" onclick="event.stopPropagation();Cart.add(${product.id},'${product.sizes[1]}');return false;">+ Add to Cart</button>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();window.location.href='product.html?id=${product.id}';return false;">View</button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-name">${product.name}</div>
      <div class="product-tagline">${product.tagline}</div>
      <div class="product-price-row">
        <div class="product-price"><span class="product-price-from">from </span>${formatPrice(product.price)}</div>
        <div class="product-rating"><span class="stars">${renderStars(product.rating)}</span> (${product.reviews})</div>
      </div>
    </div>
  </article>`;
}

function renderOrderItems(cart) {
  return cart.map(item => `
    <div class="order-item">
      <div class="order-item-thumb">
        <div class="${item.cssClass}">
          <div class="product-frame-preview" style="padding:2px;aspect-ratio:4/5;"><div class="product-frame-inner"></div></div>
        </div>
      </div>
      <div class="order-item-details">
        <div class="order-item-name">${item.name}</div>
        <div class="order-item-meta">Size ${item.size} × ${item.qty}</div>
      </div>
      <div class="order-item-price">${formatPrice(item.price * item.qty)}</div>
    </div>`).join('');
}

function renderOrderSummary(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const cart = Cart.get();
  const subtotal = Cart.subtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const gst = subtotal * GST_RATE;
  const total = subtotal + shipping + gst;
  el.innerHTML = `
    <h3>Order Summary</h3>
    ${renderOrderItems(cart)}
    <div style="margin-top:1rem;">
      <div class="summary-line"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-line"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:var(--success)">Free</span>' : formatPrice(shipping)}</span></div>
      <div class="summary-line"><span>GST (18%)</span><span>${formatPrice(gst)}</span></div>
      <div class="summary-line total"><span>Total</span><span>${formatPrice(total)}</span></div>
    </div>`;
}

function generateOrderId() {
  return 'MBY-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 5).toUpperCase();
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
  updateCartBadge();
});
