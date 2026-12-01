const PRODUCTS = {
  1: { id:1, name:'Oud Al Malak', sub:'King of Oud', num:'No. 01', desc:'Deep, smoky Cambodian oud layered with saffron and dark amber. A scent fit for royalty — bold, commanding, unforgettable.', notes:['Oud','Saffron','Amber'], imgClass:'card-img-1', sizes:[{label:'30ml',price:189},{label:'50ml',price:269},{label:'100ml',price:389}] },
  2: { id:2, name:'Layla Al Oud', sub:'Night of Oud', num:'No. 02', desc:'Taif rose entwined with white musk and a whisper of sandalwood. Mysterious, feminine, eternal.', notes:['Taif Rose','Musk','Sandalwood'], imgClass:'card-img-2', sizes:[{label:'30ml',price:219},{label:'50ml',price:299},{label:'100ml',price:419}] },
  3: { id:3, name:'Bakhoor Sultani', sub:"Sultan's Incense", num:'No. 03', desc:'Omani frankincense, resins, and warm spices that linger like a royal memory.', notes:['Frankincense','Resin','Spice'], imgClass:'card-img-3', sizes:[{label:'30ml',price:199},{label:'50ml',price:279},{label:'100ml',price:399}] },
  4: { id:4, name:'Zahrat Al Sharq', sub:'Flower of the East', desc:'Jasmine and neroli kissed by golden amber and a base of precious oud. Light as desert dawn.', num:'No. 04', notes:['Jasmine','Neroli','Oud'], imgClass:'card-img-4', sizes:[{label:'30ml',price:179},{label:'50ml',price:249},{label:'100ml',price:369}] }
};

let cart = [];
let currentProduct = null;
let selectedSize = 0;
let qty = 1;

// TOAST
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// CART COUNT
function updateCartCount() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  el.textContent = total;
  el.style.display = total > 0 ? 'flex' : 'none';
}

// RENDER CART
function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    footerEl.style.display = 'none';
    itemsEl.innerHTML = '';
    itemsEl.appendChild(emptyEl);
    return;
  }

  emptyEl.style.display = 'none';
  footerEl.style.display = 'block';

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  totalEl.textContent = '$' + subtotal.toLocaleString();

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
          <span class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</span>
          <button class="cart-item-remove" data-idx="${idx}">Remove</button>
        </div>
      </div>`;
    itemsEl.appendChild(div);
  });

  itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      cart.splice(+btn.dataset.idx, 1);
      renderCart();
      updateCartCount();
    });
  });
}

// OPEN / CLOSE CART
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

// ADD TO CART (quick — default first size)
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const p = PRODUCTS[btn.dataset.id];
    const size = p.sizes[0];
    const existing = cart.find(i => i.id === p.id && i.size === size.label);
    if (existing) existing.qty++;
    else cart.push({ id: p.id, name: p.name, size: size.label, price: size.price, qty: 1, imgClass: p.imgClass });
    updateCartCount();
    showToast(p.name + ' added to cart ✦');
  });
});

// PRODUCT MODAL
function openProductModal(id) {
  const p = PRODUCTS[id];
  currentProduct = p;
  selectedSize = 0;
  qty = 1;

  document.getElementById('modalNum').textContent = p.num;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalSub').textContent = p.sub;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('qtyVal').textContent = 1;

  const imgEl = document.getElementById('modalImg');
  imgEl.className = 'product-modal-img ' + p.imgClass;

  const notesEl = document.getElementById('modalNotes');
  notesEl.innerHTML = p.notes.map(n => `<span>${n}</span>`).join('');

  const sizeEl = document.getElementById('sizeOptions');
  sizeEl.innerHTML = p.sizes.map((s, i) =>
    `<button class="size-opt${i===0?' active':''}" data-idx="${i}">${s.label} — $${s.price}</button>`
  ).join('');
  document.getElementById('modalPrice').textContent = '$' + p.sizes[0].price;

  sizeEl.querySelectorAll('.size-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      sizeEl.querySelectorAll('.size-opt').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = +btn.dataset.idx;
      document.getElementById('modalPrice').textContent = '$' + p.sizes[selectedSize].price;
    });
  });

  document.getElementById('productOverlay').classList.add('open');
}

document.querySelectorAll('.quick-view').forEach(btn => {
  btn.addEventListener('click', () => openProductModal(+btn.dataset.id));
});
document.getElementById('productClose').addEventListener('click', () => {
  document.getElementById('productOverlay').classList.remove('open');
});
document.getElementById('productOverlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('productOverlay'))
    document.getElementById('productOverlay').classList.remove('open');
});

// QTY
document.getElementById('qtyMinus').addEventListener('click', () => {
  if (qty > 1) { qty--; document.getElementById('qtyVal').textContent = qty; }
});
document.getElementById('qtyPlus').addEventListener('click', () => {
  qty++; document.getElementById('qtyVal').textContent = qty;
});

// MODAL ADD TO CART
document.getElementById('modalAddCart').addEventListener('click', () => {
  const p = currentProduct;
  const size = p.sizes[selectedSize];
  const existing = cart.find(i => i.id === p.id && i.size === size.label);
  if (existing) existing.qty += qty;
  else cart.push({ id: p.id, name: p.name, size: size.label, price: size.price, qty, imgClass: p.imgClass });
  updateCartCount();
  document.getElementById('productOverlay').classList.remove('open');
  showToast(p.name + ' added to cart ✦');
});

// CHECKOUT
document.getElementById('checkoutBtn').addEventListener('click', () => {
  document.getElementById('checkoutOverlay').classList.add('open');
  document.getElementById('step1').classList.add('active');
  document.getElementById('step2').classList.remove('active');
  document.getElementById('step3').classList.remove('active');
});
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
    `<div class="order-summary-item"><span>${i.name} (${i.size}) x${i.qty}</span><span>$${(i.price*i.qty).toLocaleString()}</span></div>`
  ).join('') + `<div class="order-summary-total"><span>Total</span><span>$${subtotal.toLocaleString()}</span></div>`;
  document.getElementById('step2').classList.add('active');
});

document.getElementById('paymentForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('step2').classList.remove('active');
  document.getElementById('orderNum').textContent = 'Order #AMR-' + Math.floor(100000 + Math.random() * 900000);
  document.getElementById('step3').classList.add('active');
  cart = [];
  updateCartCount();
});

document.getElementById('continueShopping').addEventListener('click', () => {
  document.getElementById('checkoutOverlay').classList.remove('open');
  closeCart();
});

// Card number formatting
document.getElementById('cardNum').addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim();
});

// FILTER
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.card').forEach(card => {
      card.classList.toggle('hidden', f !== 'all' && card.dataset.category !== f);
    });
  });
});

// WISHLIST
document.querySelectorAll('.card-wishlist').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
    showToast(btn.classList.contains('active') ? 'Added to wishlist ✦' : 'Removed from wishlist');
  });
});

// SEARCH
document.getElementById('searchToggle').addEventListener('click', () => {
  document.getElementById('searchBar').classList.toggle('open');
  if (document.getElementById('searchBar').classList.contains('open'))
    document.getElementById('searchInput').focus();
});
document.getElementById('searchInput').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('.card').forEach(card => {
    const name = card.querySelector('h3').textContent.toLowerCase();
    card.classList.toggle('hidden', q.length > 0 && !name.includes(q));
  });
});

// NEWSLETTER
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Welcome to the AMIRE Inner Circle ✦');
  e.target.reset();
});

// SCROLL REVEAL
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
const style = document.createElement('style');
style.textContent = '.reveal{opacity:0;transform:translateY(30px);transition:opacity 0.7s ease,transform 0.7s ease}.reveal.visible{opacity:1;transform:none}';
document.head.appendChild(style);
document.querySelectorAll('.card, .why-item, .story-text, .story-ornament, .trust-item').forEach(el => {
  el.classList.add('reveal'); observer.observe(el);
});

// NAV scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 50 ? 'rgba(10,8,4,0.99)' : 'rgba(10,8,4,0.95)';
});
