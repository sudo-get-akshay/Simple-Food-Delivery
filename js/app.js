// Simple Food Delivery - Global Orchestrator & State Manager
import { CONFIG } from './config.js?v=3';

// ==========================================================================
// Theme Management
// ==========================================================================
export function initTheme() {
  const savedTheme = localStorage.getItem('simple_food_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('simple_food_theme', newTheme);
      showToast(`Switched to ${newTheme} mode.`);
    });
  }
}

// ==========================================================================
// Shopping Cart Operations (Syncs to LocalStorage)
// ==========================================================================
let cart = JSON.parse(localStorage.getItem('simple_food_cart')) || [];

export function getCart() {
  return cart;
}

export function saveCart() {
  localStorage.setItem('simple_food_cart', JSON.stringify(cart));
  // Dispatch event to notify specific page renderers
  window.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
  updateCartBadge();
}

export function addToCart(product, qty = 1, restaurant = {}) {
  // Business Rule: Standard food delivery platforms restrict ordering from multiple restaurants simultaneously
  if (cart.length > 0 && cart[0].restaurantId !== restaurant.id) {
    const confirmClear = confirm(`Your cart contains items from "${cart[0].restaurantName}". Would you like to empty your cart and start a new order from "${restaurant.name}"?`);
    if (confirmClear) {
      clearCart();
    } else {
      return false;
    }
  }

  const existingItemIndex = cart.findIndex(item => item.id === product.id);
  if (existingItemIndex > -1) {
    cart[existingItemIndex].qty += qty;
    if (cart[existingItemIndex].qty <= 0) {
      cart.splice(existingItemIndex, 1);
    }
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: qty,
      image: product.image,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name
    });
  }
  
  saveCart();
  showToast(`${product.name} added to cart.`);
  return true;
}

export function updateCartQty(productId, qty) {
  const itemIndex = cart.findIndex(item => item.id === productId);
  if (itemIndex > -1) {
    cart[itemIndex].qty = qty;
    if (cart[itemIndex].qty <= 0) {
      cart.splice(itemIndex, 1);
    }
    saveCart();
  }
}

export function removeFromCart(productId) {
  const itemIndex = cart.findIndex(item => item.id === productId);
  if (itemIndex > -1) {
    const itemName = cart[itemIndex].name;
    cart.splice(itemIndex, 1);
    saveCart();
    showToast(`${itemName} removed.`);
  }
}

export function clearCart() {
  cart = [];
  saveCart();
}

export function getCartCount() {
  return cart.reduce((total, item) => total + item.qty, 0);
}

function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ==========================================================================
// Toast Notifications
// ==========================================================================
export function showToast(message, color = 'var(--primary)') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.borderLeftColor = color;
  
  const icon = document.createElement('span');
  icon.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
  `;
  icon.style.color = color;
  
  const text = document.createElement('span');
  text.textContent = message;
  
  toast.appendChild(icon);
  toast.appendChild(text);
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Add CSS slideOut animation dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ==========================================================================
// Header Animation & Navigation Controls
// ==========================================================================
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 80) {
      header.classList.remove('site-header--scroll-down', 'site-header--scroll-up');
      return;
    }
    
    if (currentScroll > lastScroll && !header.classList.contains('site-header--scroll-down')) {
      // Scrolling down
      header.classList.remove('site-header--scroll-up');
      header.classList.add('site-header--scroll-down');
    } else if (currentScroll < lastScroll && header.classList.contains('site-header--scroll-down')) {
      // Scrolling up
      header.classList.remove('site-header--scroll-down');
      header.classList.add('site-header--scroll-up');
    }
    
    lastScroll = currentScroll;
  });
}

function initNavigationDrawers() {
  const menuBtn = document.querySelector('.menu-toggle');
  const closeBtn = document.querySelector('.sidebar-close');
  const sidebar = document.querySelector('.mobile-sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  
  if (menuBtn && sidebar && overlay) {
    const openDrawer = () => {
      sidebar.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    
    const closeDrawer = () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    };
    
    menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);
    
    // Auto close drawer on navigation click
    sidebar.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }
}

// ==========================================================================
// Clerk Google Authentication Integration Wrapper
// ==========================================================================
export async function initClerk() {
  const container = document.getElementById('clerk-auth-gate');
  const userButtonContainer = document.getElementById('clerk-user-button');
  
  if (window.Clerk) {
    if (!window.Clerk.isReady()) {
      try {
        await window.Clerk.load({
          publishableKey: CONFIG.CLERK_PUBLISHABLE_KEY
        });
      } catch (e) {
        console.warn("Clerk load failed:", e);
        return handleMockAuth(container, userButtonContainer);
      }
    }
    return handleRealAuth(window.Clerk, container, userButtonContainer);
  }

  // Load dynamically
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.clerk.io/clerk.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-clerk-publishable-key', CONFIG.CLERK_PUBLISHABLE_KEY);
    
    script.onload = async () => {
      if (window.Clerk) {
        try {
          if (!window.Clerk.isReady()) {
            await window.Clerk.load({
              publishableKey: CONFIG.CLERK_PUBLISHABLE_KEY
            });
          }
          resolve(handleRealAuth(window.Clerk, container, userButtonContainer));
        } catch (err) {
          console.warn("Clerk load failed after script load:", err);
          resolve(handleMockAuth(container, userButtonContainer));
        }
      } else {
        resolve(handleMockAuth(container, userButtonContainer));
      }
    };
    
    script.onerror = () => {
      console.warn("Clerk script load failed.");
      resolve(handleMockAuth(container, userButtonContainer));
    };
    document.head.appendChild(script);
  });
}

function handleRealAuth(clerk, container, userButtonContainer) {
  const user = clerk.user;
  if (user) {
    // Authenticated State
    if (userButtonContainer) {
      userButtonContainer.innerHTML = ''; // Clear fallback buttons
      clerk.mountUserButton(userButtonContainer, {
        afterSignOutUrl: window.location.origin + window.location.pathname
      });
    }
    return {
      isSignedIn: true,
      email: user.primaryEmailAddress.emailAddress,
      fullName: user.fullName || "Google User"
    };
  } else {
    // Unauthenticated State
    if (userButtonContainer) {
      userButtonContainer.innerHTML = `
        <a href="checkout.html" class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.75rem;">
          Login
        </a>
      `;
    }
    if (container) {
      clerk.mountSignIn(container, {
        redirectUrl: window.location.href
      });
    }
    return { isSignedIn: false };
  }
}

function handleMockAuth(container, userButtonContainer) {
  const mockUser = JSON.parse(sessionStorage.getItem('simple_food_mock_user'));
  
  if (mockUser) {
    if (userButtonContainer) {
      userButtonContainer.innerHTML = `
        <button id="mock-signout" class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.75rem;">
          Sign Out (${mockUser.fullName.split(' ')[0]})
        </button>
      `;
      document.getElementById('mock-signout').addEventListener('click', () => {
        sessionStorage.removeItem('simple_food_mock_user');
        window.location.reload();
      });
    }
    return {
      isSignedIn: true,
      email: mockUser.email,
      fullName: mockUser.fullName
    };
  } else {
    if (userButtonContainer) {
      userButtonContainer.innerHTML = `
        <a href="checkout.html" class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.75rem;">
          Login
        </a>
      `;
    }
    if (container) {
      container.innerHTML = `
        <div style="border: 1px solid var(--border-color); padding: 24px; border-radius: var(--radius-md); background: var(--bg-secondary);">
          <p style="margin-bottom: 16px; font-weight: 500;">🔒 Google Auth Sandbox Bypass</p>
          <button id="mock-signin-btn" class="btn btn-primary" style="width: 100%;">
             Connect with Google (Bypass Gate)
          </button>
        </div>
      `;
      document.getElementById('mock-signin-btn').addEventListener('click', () => {
        const mockProfile = {
          email: "sandbox-user@gmail.com",
          fullName: "Akshay Kumar"
        };
        sessionStorage.setItem('simple_food_mock_user', JSON.stringify(mockProfile));
        showToast("Welcome! Mock login completed successfully.", "var(--veg-color)");
        setTimeout(() => window.location.reload(), 800);
      });
    }
    return { isSignedIn: false };
  }
}

// Render dynamic disclaimer
export function initDisclaimer() {
  const main = document.body;
  if (!document.querySelector('.disclaimer-banner')) {
    const banner = document.createElement('div');
    banner.className = 'disclaimer-banner';
    banner.innerHTML = `
      <div class="disclaimer-text">
        <strong>Educational UI Clone:</strong> This website is a demonstration build for training purposes under the TAP Academy Frontend Assignment. It is not affiliated with any brand. All transactions are simulated.
      </div>
    `;
    main.insertBefore(banner, main.firstChild);
  }
}

// ==========================================================================
// App Initialization
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateCartBadge();
  initHeaderScroll();
  initNavigationDrawers();
  initDisclaimer();
  
  // Safely initialize clerk (fails gracefully if off-line)
  initClerk().catch(err => {
    console.warn("Clerk failed to load. Authentication functions will work in demo/mock mode.", err);
  });
});
