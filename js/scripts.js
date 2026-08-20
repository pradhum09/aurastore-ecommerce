/* AuraStore Global Scripts */

// Update navigation cart counts on load
document.addEventListener('DOMContentLoaded', () => {
  updateNavCartCount();
});

// Toast System
function showToast(message, duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'custom-toast';
  toast.innerHTML = `
    <i class="bi bi-check2-circle" style="color: hsl(var(--primary)); font-size: 1.25rem; flex-shrink:0;"></i>
    <div style="flex:1; line-height: 1.4;">${message}</div>
  `;

  container.appendChild(toast);

  // Set timeout to hide toast
  setTimeout(() => {
    toast.classList.add('hide');
    // Remove from DOM after hide animation completes
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration - 300);
}

// Global Cart Helpers
function updateNavCartCount() {
  const badge = document.getElementById('nav-cart-count');
  if (!badge) return;

  let cart = [];
  try {
    const storage = localStorage.getItem('aurastore_cart');
    if (storage) {
      cart = JSON.parse(storage);
    }
  } catch (e) {
    cart = [];
  }

  let totalQty = 0;
  if (Array.isArray(cart)) {
    cart.forEach(item => {
      totalQty += (parseInt(item.qty) || 0);
    });
  }

  badge.textContent = totalQty;
}

function addToCartGlobal(id, name, price, qty = 1) {
  let cart = [];
  try {
    const storage = localStorage.getItem('aurastore_cart');
    if (storage) {
      cart = JSON.parse(storage);
    }
  } catch (e) {
    cart = [];
  }

  if (!Array.isArray(cart)) {
    cart = [];
  }

  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.qty += qty;
  } else {
    cart.push({
      id: id,
      name: name,
      price: price,
      qty: qty
    });
  }

  localStorage.setItem('aurastore_cart', JSON.stringify(cart));
  updateNavCartCount();
  showToast(`Added ${qty} × <strong>${name}</strong> to your cart!`);
}