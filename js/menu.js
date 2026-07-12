// Simple Food Delivery - Menu Page Controller
import { restaurants } from './data.js?v=3';
import { addToCart, getCart, updateCartQty, removeFromCart } from './app.js?v=3';

let activeRestaurant = null;
let onlyVegMenu = false;

export function initMenuPage() {
  const menuContainer = document.getElementById('menu-page-container');
  if (!menuContainer) return; // Not on the menu page

  // 1. Get restaurant ID from query params
  const urlParams = new URLSearchParams(window.location.search);
  const restId = urlParams.get('id');

  activeRestaurant = restaurants.find(r => r.id === restId);
  if (!activeRestaurant) {
    menuContainer.innerHTML = `
      <div style="text-align: center; padding: 100px 20px;">
        <span style="font-size: 4rem; display: block; margin-bottom: 20px;">🚫</span>
        <h2>Restaurant Not Found</h2>
        <p style="color: var(--text-secondary); margin-bottom: 24px;">The restaurant you are looking for does not exist or has been removed.</p>
        <a href="index.html" class="btn btn-primary">Back to Home</a>
      </div>
    `;
    return;
  }

  renderRestaurantHeader();
  renderMenu();
  setupEventListeners();

  // Listen to global cart updates to sync item quantity controls
  window.addEventListener('cartUpdated', renderMenu);
}

function renderRestaurantHeader() {
  const banner = document.getElementById('restaurant-banner-section');
  if (!banner) return;

  const cuisinesHTML = activeRestaurant.cuisines.map(c => `<span>${c}</span>`).join(' • ');

  banner.innerHTML = `
    <div class="container restaurant-detail-wrap">
      <div class="detail-img-container">
        <img class="item-img" src="${activeRestaurant.image}" alt="${activeRestaurant.name}">
      </div>
      <div class="detail-info">
        <h1 class="detail-title">${activeRestaurant.name}</h1>
        <p style="color: var(--text-secondary); font-size: 1.05rem;">${cuisinesHTML}</p>
        
        <div class="detail-meta-list">
          <div class="detail-meta-item">
            <span class="rating-label">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              ${activeRestaurant.rating}
            </span>
            <span style="font-size: 0.85rem; color: var(--text-light);">(${activeRestaurant.ratingCount}+ ratings)</span>
          </div>
          <div class="detail-meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>${activeRestaurant.deliveryTime}</span>
          </div>
          <div class="detail-meta-item">
            <span style="font-weight: 700; color: var(--text-primary);">₹${activeRestaurant.averagePrice} for two</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderMenu() {
  const menuGrid = document.getElementById('menu-items-grid');
  const sidebarLinks = document.getElementById('menu-nav-links');
  
  if (!menuGrid || !sidebarLinks) return;

  const cart = getCart();

  // Group items by category
  const categories = {};
  activeRestaurant.menu.forEach(item => {
    // Apply Veg filter
    if (onlyVegMenu && !item.isVeg) return;

    if (!categories[item.category]) {
      categories[item.category] = [];
    }
    categories[item.category].push(item);
  });

  const catKeys = Object.keys(categories);

  if (catKeys.length === 0) {
    menuGrid.innerHTML = `
      <div style="text-align: center; padding: 48px 20px;">
        <p style="color: var(--text-secondary); font-size: 1.1rem;">No items match the selected diet filters.</p>
      </div>
    `;
    sidebarLinks.innerHTML = '';
    return;
  }

  // Render Sidebar category links
  sidebarLinks.innerHTML = catKeys.map((cat, idx) => `
    <button class="menu-nav-btn ${idx === 0 ? 'active' : ''}" data-target="cat-${cat.toLowerCase()}">
      ${cat} (${categories[cat].length})
    </button>
  `).join('');

  // Add click scrolling to sidebar buttons
  sidebarLinks.querySelectorAll('.menu-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sidebarLinks.querySelectorAll('.menu-nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      const targetSec = document.getElementById(targetId);
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Render Menu items list
  menuGrid.innerHTML = catKeys.map(cat => {
    const itemsHTML = categories[cat].map(item => {
      const cartItem = cart.find(c => c.id === item.id);
      const isItemInCart = !!cartItem;
      const quantity = isItemInCart ? cartItem.qty : 0;
      
      const dietBadgeClass = item.isVeg ? 'diet-badge--veg' : 'diet-badge--nonveg';
      const dietLabel = item.isVeg ? 'Veg' : 'Non-Veg';

      // Item card quantity interface
      const ctaInterface = isItemInCart ? `
        <div class="qty-selector">
          <button class="qty-btn dec-menu-qty" data-id="${item.id}">−</button>
          <span class="qty-val">${quantity}</span>
          <button class="qty-btn inc-menu-qty" data-id="${item.id}">+</button>
        </div>
      ` : `
        <button class="btn btn-primary add-to-cart-btn" data-id="${item.id}" style="padding: 8px 16px; font-size: 0.85rem; border-radius: var(--radius-sm);">
          Add to Cart
        </button>
      `;

      return `
        <div class="menu-item-card" data-id="${item.id}">
          <div class="item-left">
            <div class="item-badge-row">
              <span class="diet-badge ${dietBadgeClass}" aria-label="${dietLabel} item"></span>
              ${item.rating ? `
                <span style="font-size: 0.8rem; font-weight: 600; color: var(--secondary); display: flex; align-items: center; gap: 2px;">
                  ★ ${item.rating}
                </span>
              ` : ''}
            </div>
            <h3 class="item-title">${item.name}</h3>
            <div class="item-price">₹${item.price}</div>
            <p class="item-desc">${item.description}</p>
          </div>
          <div class="item-right">
            <div class="item-img-container">
              <img class="item-img" src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            ${ctaInterface}
          </div>
        </div>
      `;
    }).join('');

    return `
      <section class="menu-section" id="cat-${cat.toLowerCase()}">
        <h2 class="menu-section-title">${cat}</h2>
        <div class="menu-items-list">
          ${itemsHTML}
        </div>
      </section>
    `;
  }).join('');

  // Bind event listeners to new elements
  bindMenuInteractions();
}

function bindMenuInteractions() {
  const grid = document.getElementById('menu-items-grid');
  if (!grid) return;

  // 1. Add to Cart clicks
  grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = activeRestaurant.menu.find(m => m.id === id);
      if (item) {
        addToCart(item, 1, activeRestaurant);
      }
    });
  });

  // 2. Increment Quantity clicks
  grid.querySelectorAll('.inc-menu-qty').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const cart = getCart();
      const cartItem = cart.find(c => c.id === id);
      if (cartItem) {
        updateCartQty(id, cartItem.qty + 1);
      }
    });
  });

  // 3. Decrement Quantity clicks
  grid.querySelectorAll('.dec-menu-qty').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const cart = getCart();
      const cartItem = cart.find(c => c.id === id);
      if (cartItem) {
        updateCartQty(id, cartItem.qty - 1);
      }
    });
  });
}

function setupEventListeners() {
  const vegFilterBtn = document.getElementById('veg-menu-toggle');
  if (vegFilterBtn) {
    vegFilterBtn.addEventListener('click', () => {
      onlyVegMenu = !onlyVegMenu;
      vegFilterBtn.classList.toggle('active', onlyVegMenu);
      renderMenu();
    });
  }
}

// Auto init on DOM load
document.addEventListener('DOMContentLoaded', initMenuPage);
