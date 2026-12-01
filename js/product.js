// Product detail page JS
// Called from each product page: initProduct(name, imgClass)
function initProduct(productName, imgClass) {
  let selectedPrice = 0;
  let qty = 1;

  // Read initial price from first active size button
  const firstSize = document.querySelector('.size-opt.active');
  if (firstSize) selectedPrice = +firstSize.dataset.price;

  // Size selection
  document.querySelectorAll('.size-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-opt').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPrice = +btn.dataset.price;
      document.getElementById('productPrice').textContent = 'AED ' + selectedPrice.toLocaleString();
    });
  });

  // Qty
  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (qty > 1) { qty--; document.getElementById('qtyVal').textContent = qty; }
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    qty++; document.getElementById('qtyVal').textContent = qty;
  });

  // Add to cart
  document.getElementById('addToCartBtn').addEventListener('click', () => {
    const sizeBtn = document.querySelector('.size-opt.active');
    const sizeLabel = sizeBtn ? sizeBtn.textContent.split('—')[0].trim() : '30ml';
    const p = Object.values(PRODUCTS).find(p => p.name === productName);
    if (p) addToCart(p.id, sizeLabel, selectedPrice, qty);
  });

  // Wishlist
  const wishBtn = document.getElementById('wishlistBtn');
  if (wishBtn) {
    wishBtn.addEventListener('click', () => {
      const active = wishBtn.classList.toggle('active');
      wishBtn.textContent = active ? 'Remove from Wishlist ♥' : 'Add to Wishlist ♡';
      showToast(active ? 'Added to wishlist ✦' : 'Removed from wishlist');
    });
  }

  // Thumbnail gallery
  document.querySelectorAll('.product-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.product-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      document.getElementById('mainImg').style.backgroundImage = `url('${thumb.dataset.img}')`;
    });
  });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });

  // Reveal
  document.querySelectorAll('.related-card, .review-item').forEach(el => {
    el.classList.add('reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    obs.observe(el);
  });
}
