// Common JS for about / contact pages
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Welcome to the AMIRE Inner Circle ✦');
    e.target.reset();
  });
}
