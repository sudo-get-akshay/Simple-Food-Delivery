// Simple Food Delivery - Order Success & Tracker Controller

export function initOrderSuccess() {
  const receiptContainer = document.getElementById('success-receipt-container');
  if (!receiptContainer) return; // Not on the success page

  // 1. Read receipt from sessionStorage cache
  const receipt = JSON.parse(sessionStorage.getItem('simple_food_receipt'));

  if (!receipt) {
    receiptContainer.innerHTML = `
      <div style="text-align: center; padding: 48px 20px;">
        <span style="font-size: 4rem; display: block; margin-bottom: 20px;">⚠️</span>
        <h2>No Order Found</h2>
        <p style="color: var(--text-secondary); margin-bottom: 24px;">We couldn't locate any recent transaction records in your session.</p>
        <a href="index.html" class="btn btn-primary">Go to Home</a>
      </div>
    `;
    return;
  }

  // 2. Render receipt lines
  const orderRefEl = document.getElementById('success-order-ref');
  const emailEl = document.getElementById('success-email');
  const totalEl = document.getElementById('success-total');
  const restaurantEl = document.getElementById('success-restaurant');

  if (orderRefEl) orderRefEl.textContent = receipt.orderRef;
  if (emailEl) emailEl.textContent = receipt.email;
  if (totalEl) totalEl.textContent = `₹${receipt.total.toLocaleString('en-IN')}`;
  if (restaurantEl) restaurantEl.textContent = receipt.restaurantName;

  // 3. Start animated delivery tracking stepper
  startDeliveryTracker();
}

function startDeliveryTracker() {
  const progressLine = document.getElementById('tracker-progress-line');
  const nodes = document.querySelectorAll('.step-node');
  
  if (!progressLine || nodes.length < 4) return;

  // Initial State: Step 1 (Ordered) is active, line is 0%
  setTimeout(() => {
    progressLine.style.width = '0%';
    nodes[0].classList.add('active');
  }, 100);

  // Time progress states
  // Step 2: Preparing Food (after 4 seconds, progress = 33%)
  setTimeout(() => {
    progressLine.style.width = '33%';
    nodes[0].classList.remove('active');
    nodes[0].classList.add('completed');
    nodes[1].classList.add('active');
    updateStatusStatusText("🍳 Preparing your delicious meal...");
  }, 4000);

  // Step 3: Out for Delivery (after 10 seconds, progress = 66%)
  setTimeout(() => {
    progressLine.style.width = '66%';
    nodes[1].classList.remove('active');
    nodes[1].classList.add('completed');
    nodes[2].classList.add('active');
    updateStatusStatusText("🛵 Rider is on the way to your door!");
  }, 10000);

  // Step 4: Arrived (after 16 seconds, progress = 100%)
  setTimeout(() => {
    progressLine.style.width = '100%';
    nodes[2].classList.remove('active');
    nodes[2].classList.add('completed');
    nodes[3].classList.add('completed');
    updateStatusStatusText("🎁 Order Delivered! Enjoy your meal!");
    triggerConfettiEffect();
  }, 16000);
}

function updateStatusStatusText(text) {
  const statusEl = document.getElementById('success-status-text');
  if (statusEl) {
    statusEl.innerHTML = `<strong style="color: var(--primary);">${text}</strong>`;
  }
}

// Subtle confetti burst animation using HTML5 floating nodes
function triggerConfettiEffect() {
  const successCard = document.querySelector('.success-card');
  if (!successCard) return;

  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'absolute';
    confetti.style.width = '8px';
    confetti.style.height = '8px';
    confetti.style.borderRadius = '50%';
    
    // Random color
    const colors = ['#FF5A36', '#F5A623', '#2E7D32', '#3F51B5'];
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Spread coordinates from center
    const rect = successCard.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 3;
    
    confetti.style.left = `${x}px`;
    confetti.style.top = `${y}px`;
    confetti.style.zIndex = '9999';
    confetti.style.pointerEvents = 'none';

    document.body.appendChild(confetti);

    const destX = x + (Math.random() - 0.5) * 400;
    const destY = y + (Math.random() - 0.5) * 400 - 100;

    confetti.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${destX - x}px, ${destY - y}px) scale(0.5)`, opacity: 0 }
    ], {
      duration: 1000 + Math.random() * 1000,
      easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)',
      fill: 'forwards'
    });

    setTimeout(() => confetti.remove(), 2000);
  }
}

// Auto init on DOM load
document.addEventListener('DOMContentLoaded', initOrderSuccess);
