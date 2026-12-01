// Shop page JS
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.shop-card').forEach(card => {
      card.classList.toggle('hidden', f !== 'all' && card.dataset.category !== f);
    });
  });
});

document.getElementById('sortSelect').addEventListener('change', (e) => {
  const grid = document.getElementById('shopGrid');
  const cards = [...grid.querySelectorAll('.shop-card')];
  cards.sort((a, b) => {
    const pa = +a.dataset.price, pb = +b.dataset.price;
    if (e.target.value === 'low') return pa - pb;
    if (e.target.value === 'high') return pb - pa;
    return 0;
  });
  cards.forEach(c => grid.appendChild(c));
});

document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
    showToast(btn.classList.contains('active') ? 'Added to wishlist ✦' : 'Removed from wishlist');
  });
});

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const p = PRODUCTS[+btn.dataset.id];
    addToCart(p.id, p.sizes[0].label, p.sizes[0].price, 1);
  });
});

document.querySelectorAll('.shop-card').forEach(el => {
  el.classList.add('reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  obs.observe(el);
});
