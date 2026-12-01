// Load mobile menu on every page
document.addEventListener('DOMContentLoaded', function() {
  const s = document.createElement('script');
  const cartScript = document.querySelector('script[src*="cart.js"]');
  const base = cartScript ? cartScript.src.replace('cart.js', '') : 'js/';
  s.src = base + 'mobile-menu.js';
  document.body.appendChild(s);
});

// Shared cart logic — included on every page
const PRODUCTS = {
  1: { id:1, name:'Oud Al Malak', sub:'King of Oud', imgClass:'shop-img-1', sizes:[{label:'30ml',price:695},{label:'50ml',price:990},{label:'100ml',price:1430}] },
  2: { id:2, name:'Layla Al Oud', sub:'Night of Oud', imgClass:'shop-img-2', sizes:[{label:'30ml',price:805},{label:'50ml',price:1100},{label:'100ml',price:1595}] },
  3: { id:3, name:'Bakhoor Sultani', sub:"Sultan's Incense", imgClass:'shop-img-3', sizes:[{label:'30ml',price:730},{label:'50ml',price:1030},{label:'100ml',price:1490}] },
  4: { id:4, name:'Zahrat Al Sharq', sub:'Flower of the East', imgClass:'shop-img-4', sizes:[{label:'30ml',price:660},{label:'50ml',price:915},{label:'100ml',price:1350}] }
};

let cart = JSON.parse(localStorage.getItem('amire_cart') || '[]');

function saveCart() { localStorage.setItem('amire_cart', JSON.stringify(cart)); }

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function updateCartCount() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  if (!el) return;
  el.textContent = total;
  el.style.display = total > 0 ? 'flex' : 'none';
}

function addToCart(productId, sizeLabel, price, qty) {
  const p = PRODUCTS[productId];
  const existing = cart.find(i => i.id === productId && i.size === sizeLabel);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, name: p.name, size: sizeLabel, price, qty, imgClass: p.imgClass });
  saveCart();
  updateCartCount();
  showToast(p.name + ' added to cart ✦');
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '';
    itemsEl.appendChild(emptyEl);
    emptyEl.style.display = 'block';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  emptyEl.style.display = 'none';
  if (footerEl) footerEl.style.display = 'block';
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (totalEl) totalEl.textContent = 'AED ' + subtotal.toLocaleString();

  itemsEl.innerHTML = '';
  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-img ${item.imgClass}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">${item.size} · Qty ${item.qty}</div>
        <div class="cart-item-row">
          <span class="cart-item-price">AED ${(item.price * item.qty).toLocaleString()}</span>
          <button class="cart-item-remove" data-idx="${idx}">Remove</button>
        </div>
      </div>`;
    itemsEl.appendChild(div);
  });

  itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      cart.splice(+btn.dataset.idx, 1);
      saveCart();
      renderCart();
      updateCartCount();
    });
  });
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  renderCart();
}
function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);

// Checkout
const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    document.getElementById('checkoutOverlay').classList.add('open');
    document.getElementById('step1').classList.add('active');
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.remove('active');
  });
}
document.getElementById('checkoutClose').addEventListener('click', () => {
  document.getElementById('checkoutOverlay').classList.remove('open');
});
document.getElementById('checkoutOverlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('checkoutOverlay'))
    document.getElementById('checkoutOverlay').classList.remove('open');
});

document.getElementById('shippingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('step1').classList.remove('active');
  const summary = document.getElementById('orderSummary');
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  summary.innerHTML = cart.map(i =>
    `<div class="order-summary-item"><span>${i.name} (${i.size}) ×${i.qty}</span><span>AED ${(i.price*i.qty).toLocaleString()}</span></div>`
  ).join('') + `<div class="order-summary-total"><span>Total</span><span>AED ${subtotal.toLocaleString()}</span></div>`;
  document.getElementById('step2').classList.add('active');
});

document.getElementById('paymentForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('step2').classList.remove('active');
  document.getElementById('orderNum').textContent = 'Order #AMR-' + Math.floor(100000 + Math.random() * 900000);
  document.getElementById('step3').classList.add('active');
  cart = []; saveCart(); updateCartCount();
});

document.getElementById('continueShopping').addEventListener('click', () => {
  document.getElementById('checkoutOverlay').classList.remove('open');
  closeCart();
});

const cardNumEl = document.getElementById('cardNum');
if (cardNumEl) cardNumEl.addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim();
});

// Nav scroll
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  if (nav) nav.style.background = window.scrollY > 50 ? 'rgba(10,8,4,0.99)' : 'rgba(10,8,4,0.95)';
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

updateCartCount();
