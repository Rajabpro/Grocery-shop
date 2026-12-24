/* Greeny — script.js (small, plain JavaScript) */

// 1. Mobile menu open/close
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// 2. Add to cart counter
const cartCount = document.getElementById('cart-count');
let count = 0;
document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', () => {
  cartCount.textContent = ++count;
  btn.textContent = 'Added ✓';
  setTimeout(() => (btn.textContent = 'Add to Cart'), 1200);
}));

// 3. Search best sellers by name
const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const products = document.querySelectorAll('.product');
const noResults = document.getElementById('no-results');

function search() {
  const q = input.value.trim().toLowerCase();
  let shown = 0;
  products.forEach(p => {
    const match = p.querySelector('h3').textContent.toLowerCase().includes(q);
    p.hidden = !match;
    if (match) shown++;
  });
  noResults.hidden = shown > 0;
}
input.addEventListener('input', search);
form.addEventListener('submit', e => {
  e.preventDefault();
  search();
  document.getElementById('bestsellers').scrollIntoView({ behavior: 'smooth' });
});

// 4. Highlight the menu link of the section being viewed
const links = document.querySelectorAll('.main-nav a');
const ids = ['home', 'categories', 'offer', 'bestsellers', 'about', 'reviews', 'contact'];
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
ids.forEach(id => observer.observe(document.getElementById(id)));

// 5. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
