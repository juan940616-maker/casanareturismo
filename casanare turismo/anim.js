// Scroll suave
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
// Ejemplo: mostrar nombre del plato al hacer clic
document.querySelectorAll('.plato img').forEach(img => {
  img.addEventListener('click', () => {
    alert(`Este plato es: ${img.alt}`);
  });
});

// Animación al hacer scro
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Validación de formulario
document.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const message = e.target.message.value.trim();

  if (!name || !email || !message) {
    alert('Por favor completa todos los campos.');
    return;
  }

  alert(`Gracias por contactarnos, ${name}. ¡Te responderemos pronto!`);
  e.target.reset();
});
