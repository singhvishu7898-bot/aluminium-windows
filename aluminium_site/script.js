const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', () => nav.classList.toggle('active'));
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('active')));
