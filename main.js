{
  const b = document.querySelector('.burger'), n = document.getElementById('nav');
  if (b && n) b.addEventListener('click', () => {
    const o = n.classList.toggle('open');
    b.setAttribute('aria-expanded', o);
  });
  // L'offre de lancement disparaît d'elle-même après le 31 janvier 2027
  const fin = new Date(2027, 1, 1);
  if (new Date() >= fin) {
    document.querySelectorAll('.launch').forEach(e => e.remove());
    document.querySelectorAll('.old').forEach(e => { const p = e.parentElement; p.textContent = e.textContent; });
  }
  document.querySelectorAll('.yr').forEach(e => e.textContent = new Date().getFullYear());
}
