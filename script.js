const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('.appointment-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Terminanfrage – ${data.get('service')}`);
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\n` +
    `E-Mail: ${data.get('email')}\n` +
    `Leistung: ${data.get('service')}\n\n` +
    `${data.get('message')}`
  );
  window.location.href = `mailto:ruedi.boesch@gmail.com?subject=${subject}&body=${body}`;
});
