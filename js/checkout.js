// Simple Food Delivery - Checkout Page Controller
import { getCart, clearCart, initClerk, showToast } from './app.js?v=3';

let authSession = null;

export async function initCheckoutPage() {
  const checkoutContainer = document.getElementById('checkout-page-container');
  if (!checkoutContainer) return; // Not on the checkout page

  // 1. Verify Cart holds items
  const cart = getCart();
  if (cart.length === 0) {
    showToast("Your cart is empty. Redirecting to menu...");
    setTimeout(() => { window.location.href = 'index.html'; }, 1000);
    return;
  }

  // Render Sidebar order breakdown
  renderCheckoutSummary();

  // 2. Initialize authentication
  authSession = await initClerk();
  
  const authPanel = document.getElementById('checkout-auth-panel');
  const formPanel = document.getElementById('checkout-form-panel');

  if (authSession.isSignedIn) {
    if (authPanel) authPanel.style.display = 'none';
    if (formPanel) {
      formPanel.style.display = 'block';
      prepopulateUserData();
    }
  } else {
    if (authPanel) authPanel.style.display = 'block';
    if (formPanel) formPanel.style.display = 'none';
  }

  // 3. Bind form submission trigger
  const form = document.getElementById('checkout-billing-form');
  if (form) {
    form.addEventListener('submit', handleCheckoutSubmit);
  }
}

function renderCheckoutSummary() {
  const summaryList = document.getElementById('checkout-items-list');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const deliveryEl = document.getElementById('checkout-delivery');
  const totalEl = document.getElementById('checkout-total');
  
  if (!summaryList) return;

  const cart = getCart();
  
  // Render Item breakdown
  summaryList.innerHTML = cart.map(item => `
    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 10px; border-bottom: 1px dashed var(--border-color); padding-bottom: 8px;">
      <span>${item.name} <strong style="color: var(--primary);">x${item.qty}</strong></span>
      <span style="font-weight: 600;">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
    </div>
  `).join('');

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const deliveryFee = subtotal >= 300 ? 0 : 50;
  const grandTotal = subtotal + deliveryFee;

  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  if (deliveryEl) deliveryEl.textContent = deliveryFee === 0 ? 'Free' : `₹${deliveryFee.toLocaleString('en-IN')}`;
  if (totalEl) totalEl.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
}

function prepopulateUserData() {
  if (!authSession) return;
  const nameInput = document.getElementById('billing-name');
  const emailInput = document.getElementById('billing-email');
  
  if (nameInput && authSession.fullName) nameInput.value = authSession.fullName;
  if (emailInput && authSession.email) emailInput.value = authSession.email;
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById('billing-name').value.trim();
  const phone = document.getElementById('billing-phone').value.trim();
  const address = document.getElementById('billing-address').value.trim();
  const city = document.getElementById('billing-city').value.trim();
  const pin = document.getElementById('billing-pin').value.trim();

  // Basic Form checks
  if (!name || !phone || !address || !city || !pin) {
    showToast("Please fill in all required delivery fields.", "var(--nonveg-color)");
    return;
  }

  // Math totals
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const deliveryFee = subtotal >= 300 ? 0 : 50;
  const grandTotal = subtotal + deliveryFee;

  // Generate order reference number
  const randNum = Math.floor(100000 + Math.random() * 900000);
  const orderRef = `SMP-FD-${randNum}`;

  // Cache transaction receipt in sessionStorage
  const receipt = {
    orderRef: orderRef,
    email: authSession.email || "customer@domain.com",
    fullName: name,
    total: grandTotal,
    itemsCount: cart.reduce((sum, i) => sum + i.qty, 0),
    restaurantName: cart[0].restaurantName
  };

  sessionStorage.setItem('simple_food_receipt', JSON.stringify(receipt));

  // Empty Cart
  clearCart();

  showToast("Ordering complete! Placing your order...", "var(--veg-color)");

  // Redirect to success pipeline
  setTimeout(() => {
    window.location.href = 'order-success.html';
  }, 1000);
}

// Auto init on DOM load
document.addEventListener('DOMContentLoaded', initCheckoutPage);
