const themes = {
  medo: {name:'Medo', kicker:'Medo · aquilo que atravessa o impossível', description:'O medo abre a fresta. Do outro lado, as histórias de Daniel Hartmann ganham vida.', note:'O elemento que conecta todos os outros e torna cada história possível.', image:'assets/Medo.webp', caption:'O OUTRO LADO COMEÇA NO MEDO', index:'00'},
  sangue: {name:'Sangue', kicker:'Sangue · o que pulsa sob a pele', description:'Histórias que têm pulso, calor e gosto de ferro. O medo mais antigo é o que corre dentro de você.', note:'Medo com carne e osso, do tipo que se sente antes de se ver.', image:'assets/Sangue.webp', caption:'SANGUE / O QUE PULSA SOB A PELE', index:'01'},
  morte: {name:'Morte', kicker:'Morte · o que resta depois', description:'Silêncio, cinza e a certeza de que a história não termina quando as luzes se apagam.', note:'Terror frio, de casas vazias e de gente que deveria ter ficado enterrada.', image:'assets/Morte.webp', caption:'MORTE / O QUE RESTA DEPOIS', index:'02'},
  conhecimento: {name:'Conhecimento', kicker:'Conhecimento · o que não se deve saber', description:'Existem páginas que ninguém deveria ter lido. Ele escreveu cada uma delas mesmo assim.', note:'Terror de arquivo, de símbolos e de verdades que cobram caro de quem as aprende.', image:'assets/Conhecimento.webp', caption:'CONHECIMENTO / O QUE NÃO SE DEVE SABER', index:'03'},
  energia: {name:'Energia', kicker:'Energia · o que estala no ar', description:'O ar estala, as luzes piscam e algo do outro lado da parede está ouvindo você ler.', note:'Terror elétrico, de aparelhos que ligam sozinhos e de presenças que ficam.', image:'assets/Energia.webp', caption:'ENERGIA / O QUE ESTALA NO AR', index:'04'}
};
const body = document.body;
const copy = document.querySelector('.hero-copy');
const heroImage = document.querySelector('#hero-sigil img');
let transitionTimer;
let pendingTheme = null;
function setTheme(key) {
  const theme = themes[key];
  if (!theme) return;
  if (key === body.dataset.theme) {
    clearTimeout(transitionTimer);
    pendingTheme = null;
    copy.classList.remove('is-changing');
    return;
  }
  if (key === pendingTheme) return;
  pendingTheme = key;
  copy.classList.add('is-changing');
  clearTimeout(transitionTimer);
  transitionTimer = setTimeout(() => {
    body.dataset.theme = key;
    document.querySelector('#theme-kicker').textContent = theme.kicker;
    document.querySelector('#theme-description').textContent = theme.description;
    document.querySelector('#note-element').textContent = theme.name;
    document.querySelector('#note-description').textContent = theme.note;
    heroImage.src = theme.image;
    heroImage.alt = `Símbolo do elemento ${theme.name}`;
    document.querySelector('#art-caption').textContent = theme.caption;
    document.querySelector('#theme-index').textContent = theme.index;
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      const active = button.dataset.themeChoice === key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    pendingTheme = null;
    requestAnimationFrame(() => copy.classList.remove('is-changing'));
  }, 260);
}
document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => {
  setTheme(button.dataset.themeChoice);
  if (window.matchMedia('(max-width: 760px)').matches) {
    document.querySelector('.topbar').classList.remove('menu-open');
    document.querySelector('.main-nav').classList.remove('open');
    document.querySelector('.theme-nav').classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Abrir navegação');
  }
}));
document.querySelectorAll('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.classList.contains('is-active'))));
// As capas são opcionais: coloque os arquivos em assets/capas/ ou mantenha os desenhos tipográficos.
document.querySelectorAll('.book-cover .cover-image').forEach(image => {
  const cover = image.closest('.book-cover');
  image.addEventListener('load', () => cover.classList.add('has-cover'));
  image.addEventListener('error', () => cover.classList.remove('has-cover'));
  if (image.complete && image.naturalWidth > 0) cover.classList.add('has-cover');
});
const menu = document.querySelector('.menu-toggle');
const topbar = document.querySelector('.topbar');
const nav = document.querySelector('.main-nav');
const themeNav = document.querySelector('.theme-nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  topbar.classList.toggle('menu-open', open);
  themeNav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fechar navegação' : 'Abrir navegação');
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  topbar.classList.remove('menu-open');
  themeNav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir navegação');
}));
document.querySelector('.subscribe-form').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.querySelector('#email');
  document.querySelector('.form-message').textContent = 'Formulário demonstrativo: conecte um serviço de e-mail para ativar as inscrições.';
  email.value = '';
});
