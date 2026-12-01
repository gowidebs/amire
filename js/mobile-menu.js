// mobile-menu.js — injected on every page via cart.js
(function () {
  const menuHTML = `
    <div class="mobile-menu" id="mobileMenu">
      <button class="mobile-menu-close" id="mobileMenuClose">✕</button>
      <a href="index.html">Home</a>
      <a href="shop.html">Shop</a>
      <a href="about.html">Our Story</a>
      <a href="contact.html">Contact</a>
    </div>`;
  document.body.insertAdjacentHTML('afterbegin', menuHTML);

  const navActions = document.querySelector('.nav-actions');
  if (navActions) {
    const btn = document.createElement('button');
    btn.className = 'hamburger';
    btn.id = 'hamburger';
    btn.setAttribute('aria-label', 'Menu');
    btn.innerHTML = '<span></span><span></span><span></span>';
    navActions.appendChild(btn);
  }

  function openMenu() {
    document.getElementById('mobileMenu').classList.add('open');
    document.getElementById('hamburger').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    document.getElementById('mobileMenu').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    const hbtn = e.target.closest('#hamburger');
    if (hbtn) {
      const isOpen = document.getElementById('mobileMenu').classList.contains('open');
      isOpen ? closeMenu() : openMenu();
      return;
    }
    if (e.target.closest('#mobileMenuClose')) { closeMenu(); return; }
    if (e.target.closest('.mobile-menu a')) { closeMenu(); return; }
  });
})();
