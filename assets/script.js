document.getElementById('year').textContent = new Date().getFullYear();

const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('accounting-next-theme');

function updateThemeIcon() {
  const isDark = document.body.classList.contains('dark-theme');
  themeToggle.innerHTML = `<i class="fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}"></i>`;
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
}

if (savedTheme === 'dark') document.body.classList.add('dark-theme');
updateThemeIcon();

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  localStorage.setItem('accounting-next-theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
  updateThemeIcon();
});

const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 20
    ? '0 8px 28px rgba(7,24,47,.12)' 
    : '0 5px 24px rgba(7,24,47,.06)';
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  document.querySelector('.scroll-progress span').style.width = progress + '%';
});

const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 550);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });
sections.forEach(section => observer.observe(section));

document.querySelectorAll('.navbar-collapse .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = bootstrap.Collapse.getInstance(document.querySelector('#navMenu'));
    if (menu) menu.hide();
  });
});

const revealTargets = document.querySelectorAll('.service-card, .section-heading, .about-visual, .about-section .col-lg-6:last-child, .contact-wrap, .location-card');
revealTargets.forEach(target => target.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealTargets.forEach(target => revealObserver.observe(target));

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const inputs = form.querySelectorAll('input, select, textarea');
  const name = inputs[0].value.trim();
  const phone = inputs[1].value.trim();
  const service = inputs[2].value;
  const message = inputs[3].value.trim();
  const text = `Hello Accounting Next,\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nMessage: ${message || 'I would like to request a consultation.'}`;
  const button = form.querySelector('button[type="submit"]');
  button.innerHTML = 'Opening WhatsApp <i class="fa-solid fa-arrow-right ms-2"></i>';
  window.open(`https://wa.me/8801730444988?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  setTimeout(() => {
    button.innerHTML = 'Send Request <i class="fa-solid fa-paper-plane ms-2"></i>';
  }, 1800);
});
