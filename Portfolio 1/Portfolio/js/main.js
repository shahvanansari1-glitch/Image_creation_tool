/* ===== MAIN JS ===== */

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 30);
});

// Active nav link
(function setActiveNav() {
  const links = document.querySelectorAll('.nav-links a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

// Hamburger menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navLinks?.classList.contains('open');
  if (spans[0]) spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
  if (spans[1]) spans[1].style.opacity = isOpen ? '0' : '1';
  if (spans[2]) spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => navLinks?.classList.remove('open'));
});

// Fade-in on scroll (IntersectionObserver)
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Progress bars animation
const progressObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const fill = e.target.querySelector('.progress-fill');
      const pct = fill?.dataset.width;
      if (pct) fill.style.width = pct + '%';
      progressObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.progress-item').forEach(el => progressObserver.observe(el));

// Contact form — submits to Formspree, falls back gracefully if form ID not set
const form = document.getElementById('contactForm');
form?.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.innerHTML = 'Sending...';
  btn.disabled = true;

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      showToast('Message sent! I\'ll get back to you soon.');
      form.reset();
    } else {
      const data = await res.json().catch(() => ({}));
      const msg = data?.errors?.map(e => e.message).join(', ') || 'Something went wrong. Please try again.';
      showToast(msg, 'error');
    }
  } catch {
    showToast('Network error — please try again.', 'error');
  } finally {
    btn.innerHTML = original;
    btn.disabled = false;
  }
});

function showToast(msg, type = 'success') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = '<span class="toast-icon"></span><span class="toast-msg"></span>';
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast-icon').textContent = type === 'error' ? '✕' : '✓';
  toast.style.borderColor = type === 'error' ? 'var(--accent)' : 'var(--primary)';
  toast.querySelector('.toast-icon').style.color = type === 'error' ? 'var(--accent)' : 'var(--primary)';
  toast.querySelector('.toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// Typed text effect (hero only)
function typeEffect(el, texts, speed = 70) {
  if (!el) return;
  let ti = 0, ci = 0, deleting = false;
  function tick() {
    const text = texts[ti];
    el.textContent = deleting ? text.slice(0, ci--) : text.slice(0, ci++);
    if (!deleting && ci > text.length) { setTimeout(() => { deleting = true; tick(); }, 1800); return; }
    if (deleting && ci < 0) { deleting = false; ti = (ti + 1) % texts.length; ci = 0; }
    setTimeout(tick, deleting ? speed / 2 : speed);
  }
  tick();
}

typeEffect(document.querySelector('.typed-text'), [
  'DevOps Engineer',
  'Technical Support Engineer',
  'CI/CD Specialist',
  'Cloud Infrastructure Engineer',
  'Automation Enthusiast'
]);
