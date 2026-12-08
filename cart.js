let cart = JSON.parse(localStorage.getItem('store_cart')) || [];

function saveCart() {
  localStorage.setItem('store_cart', JSON.stringify(cart));
  document.getElementById('cart-count').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

export function getCart() {
  return cart;
}

export function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
}

export function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

export function clearCart() {
  cart = [];
  saveCart();
}

export function initCartBadge() {
  saveCart();
}
