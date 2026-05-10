const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
const toast = document.getElementById('toast');

menuBtn?.addEventListener('click', () => mobileNav.classList.toggle('open'));
mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));

const slides = [...document.querySelectorAll('.hero-slide')];
let slideIndex = 0;
setInterval(() => {
  slides[slideIndex].classList.remove('active');
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add('active');
}, 4500);

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.flip-card').forEach(card => {
  const message = card.getAttribute('data-message') || '';
  const messageEl = card.querySelector('.message');
  if (messageEl) messageEl.textContent = message;
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
    showToast(message);
  });
});
