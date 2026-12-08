import { products } from './products.js';
import { getCart, addToCart, removeFromCart, clearCart, initCartBadge } from './cart.js';

const view = document.getElementById('app-view');

function renderProducts() {
  view.innerHTML = `
    <h1>Featured Products</h1>
    <div class="grid">
      ${products.map(p => `
        <article class="card">
          <div>
            <img src="${p.image}" alt="${p.name}" loading="lazy">
            <h3>${p.name}</h3>
          </div>
          <div>
            <p class="price">₹${p.price}</p>
            <button data-id="${p.id}" class="add-btn">Add to Cart</button>
          </div>
        </article>
      `).join('')}
    </div>
  `;

  view.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = products.find(p => p.id === Number(btn.dataset.id));
      addToCart(product);
      btn.textContent = 'Added!';
      setTimeout(() => (btn.textContent = 'Add to Cart'), 700);
    });
  });
}

function renderCart() {
  const items = getCart();
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (items.length === 0) {
    view.innerHTML = `<h1>Your Cart</h1><p>Your cart is empty. <a href="#home">Browse products</a>.</p>`;
    return;
  }

  view.innerHTML = `
    <h1>Your Cart</h1>
    ${items.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong> (x${item.qty})
          <div>₹${item.price * item.qty}</div>
        </div>
        <button class="remove-btn" data-id="${item.id}">Remove</button>
      </div>
    `).join('')}
    <div class="total-box">Total: ₹${total}</div>
    <button id="checkout-btn" style="margin-top:12px;width:100%;">Place Order</button>
  `;

  view.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(Number(btn.dataset.id));
      renderCart();
    });
  });

  document.getElementById('checkout-btn').addEventListener('click', () => {
    alert('Order placed successfully!');
    clearCart();
    window.location.hash = '#home';
  });
}

function router() {
  const route = window.location.hash || '#home';
  if (route === '#cart') {
    renderCart();
  } else {
    renderProducts();
  }
}

window.addEventListener('hashchange', router);
initCartBadge();
router();
