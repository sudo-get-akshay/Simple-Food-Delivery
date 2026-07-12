// Simple Food Delivery - Cart Page Controller
import { getCart, updateCartQty, removeFromCart } from './app.js?v=3';

export function initCartPage() {
  const panel = document.getElementById('cart-items-panel');
  if (!panel) return; // Not on the cart page

  renderCart();

  // Bind update listener
  window.addEventListener('cartUpdated', renderCart);
}

function renderCart() {
  const panel = document.getElementById('cart-items-panel');
  const summaryBox = document.getElementById('price-summary-box');
  
  if (!panel || !summaryBox) return;

  const cart = getCart();

  if (cart.length === 0) {
    // Render Empty State
    panel.innerHTML = `
      <div class="cart-empty-state">
        <span class="empty-icon">🛍️</span>
        <h2>Your Cart is Empty</h2>
        <p style="color: var(--text-secondary); margin-bottom: 24px;">Explore our premium curated kitchens and add delicious meals to your cart.</p>
        <a href="index.html" class="btn btn-primary">Browse Restaurants</a>
      </div>
    `;
    summaryBox.innerHTML = `
      <h2 class="summary-title">Order Summary</h2>
      <p style="color: var(--text-secondary); font-size: 0.9rem; text-align: center; padding: 24px 0;">No items in cart to calculate.</p>
    `;
    return;
  }

  // Render Table Header and rows
  let rowsHTML = cart.map(item => `
    <div class="cart-row" data-id="${item.id}">
      <div class="cart-item-img-wrap">
        <img class="item-img" src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h3 class="cart-item-name">${item.name}</h3>
        <span class="cart-item-rest">From ${item.restaurantName}</span>
        <button class="cart-item-remove" data-id="${item.id}">Remove</button>
      </div>
      <div class="cart-qty-wrap">
        <div class="qty-selector">
          <button class="qty-btn dec-cart-qty" data-id="${item.id}">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn inc-cart-qty" data-id="${item.id}">+</button>
        </div>
      </div>
      <div class="cart-item-price">
        ₹${(item.price * item.qty).toLocaleString('en-IN')}
      </div>
    </div>
  `).join('');

  panel.innerHTML = `
    <h2 class="cart-header-title">My Cart</h2>
    <div class="cart-items-table">
      ${rowsHTML}
    </div>
  `;

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  // Free delivery threshold: ₹300. Delivery Fee: ₹50.
  const threshold = 300;
  const deliveryFee = subtotal >= threshold ? 0 : 50;
  const grandTotal = subtotal + deliveryFee;
  
  const progressPercent = Math.min((subtotal / threshold) * 100, 100);
  const diffNeeded = threshold - subtotal;
  const deliveryStatusText = deliveryFee === 0 
    ? `<span style="color: var(--veg-color); font-weight: 600;">🎉 You qualified for FREE Delivery!</span>`
    : `Add <strong>₹${diffNeeded}</strong> more for <strong>FREE Delivery</strong>`;

  summaryBox.innerHTML = `
    <h2 class="summary-title">Order Summary</h2>
    
    <div class="summary-line">
      <span>Subtotal</span>
      <span>₹${subtotal.toLocaleString('en-IN')}</span>
    </div>
    
    <div class="summary-line">
      <span>Delivery Partner Fee</span>
      <span>${deliveryFee === 0 ? '<span style="color: var(--veg-color); font-weight: 600;">Free</span>' : `₹${deliveryFee.toLocaleString('en-IN')}`}</span>
    </div>
    
    <div class="summary-line summary-line--total">
      <span>Grand Total</span>
      <span>₹${grandTotal.toLocaleString('en-IN')}</span>
    </div>

    <div class="free-shipping-bar">
      <div>${deliveryStatusText}</div>
      <div class="free-shipping-progress">
        <div class="free-shipping-fill" style="width: ${progressPercent}%;"></div>
      </div>
    </div>

    <a href="checkout.html" class="btn btn-primary" style="width: 100%; margin-top: 24px; padding: 14px 0;">
      Proceed to Checkout
    </a>
  `;

  // Bind Actions
  bindCartInteractions();
}

function bindCartInteractions() {
  const panel = document.getElementById('cart-items-panel');
  if (!panel) return;

  // 1. Remove Item trigger
  panel.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      removeFromCart(id);
    });
  });

  // 2. Increment Quantity trigger
  panel.querySelectorAll('.inc-cart-qty').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const cart = getCart();
      const item = cart.find(c => c.id === id);
      if (item) {
        updateCartQty(id, item.qty + 1);
      }
    });
  });

  // 3. Decrement Quantity trigger
  panel.querySelectorAll('.dec-cart-qty').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const cart = getCart();
      const item = cart.find(c => c.id === id);
      if (item) {
        updateCartQty(id, item.qty - 1);
      }
    });
  });
}

// Auto init on DOM load
document.addEventListener('DOMContentLoaded', initCartPage);
