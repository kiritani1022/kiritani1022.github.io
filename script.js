const button = document.querySelector('button');
const nav = document.querySelector('nav');
function menu(open) {
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? '×' : '☰';
  nav.classList.toggle('open', open);
}
button.onclick = () => menu(!nav.classList.contains('open'));
nav.onclick = () => menu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    menu(false);
    button.focus();
  }
});
const links = [...nav.children];
function highlight() {
  const current = [...document.querySelectorAll('section')].filter(s => s.getBoundingClientRect().top < innerHeight * .45).pop();
  links.forEach(a => a.classList.toggle('active', a.hash === '#' + current?.id));
}
addEventListener('scroll', highlight, {passive:true});
highlight();
