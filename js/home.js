// Home page JS
document.querySelectorAll('.feat-card').forEach(el => {
  el.classList.add('reveal');
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  revObs.observe(el);
});

document.querySelectorAll('.why-item, .trust-item').forEach(el => {
  el.classList.add('reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  obs.observe(el);
});

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Welcome to the AMIRE Inner Circle ✦');
    e.target.reset();
  });
}
