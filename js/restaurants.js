// Simple Food Delivery - Landing Page & Restaurants controller
import { restaurants } from './data.js?v=3';

let activeCuisine = 'all';
let searchQuery = '';
let onlyVeg = false;
let onlyHighRated = false;
let activeSort = 'featured';

export function initRestaurantsList() {
  const grid = document.getElementById('restaurants-grid');
  if (!grid) return; // Not on the landing page

  renderRestaurants();
  setupFilterListeners();
}

function renderRestaurants() {
  const grid = document.getElementById('restaurants-grid');
  const countEl = document.getElementById('restaurants-count');
  
  if (!grid) return;

  // Filter logic
  let filtered = restaurants.filter(r => {
    // 1. Search Query
    const matchesSearch = searchQuery === '' || 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisines.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
      
    // 2. Cuisine Filter
    const matchesCuisine = activeCuisine === 'all' || 
      r.cuisines.includes(activeCuisine);
      
    // 3. Veg Filter (At least one veg item in menu)
    const matchesVeg = !onlyVeg || 
      r.menu.some(item => item.isVeg);
      
    // 4. Rating Filter (Rating >= 4.5)
    const matchesRating = !onlyHighRated || 
      r.rating >= 4.5;

    return matchesSearch && matchesCuisine && matchesVeg && matchesRating;
  });

  // Sort logic
  if (activeSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (activeSort === 'delivery') {
    // Extracts numeric values from "15-25 min"
    const getMinTime = (str) => parseInt(str.split('-')[0]) || 999;
    filtered.sort((a, b) => getMinTime(a.deliveryTime) - getMinTime(b.deliveryTime));
  } else if (activeSort === 'price-low') {
    filtered.sort((a, b) => a.averagePrice - b.averagePrice);
  }

  // Update count indicator
  if (countEl) {
    countEl.textContent = `${filtered.length} Restaurant${filtered.length === 1 ? '' : 's'} Available`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
        <span style="font-size: 3rem; display: block; margin-bottom: 16px;">🍽️</span>
        <h3 style="font-size: 1.5rem; margin-bottom: 8px;">No Restaurants Found</h3>
        <p style="color: var(--text-secondary);">Try clearing your search query or adjusting filters.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(r => {
    const cuisineHTML = r.cuisines.map(c => `<span style="font-size: 0.75rem; background: var(--bg-tertiary); padding: 4px 10px; border-radius: var(--radius-full);">${c}</span>`).join(' ');
    
    return `
      <article class="restaurant-card" data-id="${r.id}">
        <div class="card-img-wrap">
          <img class="card-img" src="${r.image}" alt="${r.name} banner" loading="lazy">
          ${r.rating >= 4.7 ? `<span class="card-badge">Top Rated</span>` : ''}
        </div>
        <div class="card-content">
          <div class="card-header-row">
            <h3 class="card-title">${r.name}</h3>
            <span class="rating-label">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              ${r.rating}
            </span>
          </div>
          <div class="card-cuisines" style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${cuisineHTML}
          </div>
          <div class="card-footer">
            <div class="footer-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>${r.deliveryTime}</span>
            </div>
            <div class="footer-item">
              <span style="font-weight: 700;">₹${r.averagePrice} for two</span>
            </div>
          </div>
          <a href="menu.html?id=${r.id}" class="btn btn-secondary" style="width: 100%; margin-top: 18px; padding: 8px 0; font-size: 0.85rem;">View Menu</a>
        </div>
      </article>
    `;
  }).join('');
}

function setupFilterListeners() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderRestaurants();
    });
  }

  const badges = document.querySelectorAll('.cuisine-badge');
  badges.forEach(badge => {
    badge.addEventListener('click', () => {
      badges.forEach(b => b.classList.remove('active'));
      badge.classList.add('active');
      activeCuisine = badge.getAttribute('data-cuisine');
      renderRestaurants();
    });
  });

  const vegToggle = document.getElementById('veg-toggle');
  if (vegToggle) {
    vegToggle.addEventListener('click', () => {
      onlyVeg = !onlyVeg;
      vegToggle.classList.toggle('active', onlyVeg);
      renderRestaurants();
    });
  }

  const ratingToggle = document.getElementById('rating-toggle');
  if (ratingToggle) {
    ratingToggle.addEventListener('click', () => {
      onlyHighRated = !onlyHighRated;
      ratingToggle.classList.toggle('active', onlyHighRated);
      renderRestaurants();
    });
  }

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      activeSort = e.target.value;
      renderRestaurants();
    });
  }
}

// Auto init on DOM load
document.addEventListener('DOMContentLoaded', initRestaurantsList);
