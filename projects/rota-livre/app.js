const menu = document.querySelector('.menu');
const links = document.querySelector('.navlinks');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links.addEventListener('click', event => {
  if (event.target.closest('a')) { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
});
const places = [
  {id:'morretes',name:'Morretes',type:'cidade',desc:'Ruas históricas, paisagens da serra e gastronomia regional.',tip:'Reserve tempo para caminhar pelo centro histórico.',colors:['#efc98b','#729182','#2c6255']},
  {id:'vilavelha',name:'Vila Velha',type:'natureza',desc:'Formações rochosas e caminhos em meio aos Campos Gerais.',tip:'Confira as regras e condições de visita do parque antes de ir.',colors:['#f1bc82','#c17c56','#794b36']},
  {id:'ilhadomel',name:'Ilha do Mel',type:'litoral',desc:'Praias, trilhas e paisagens costeiras para explorar a pé.',tip:'Verifique as condições de embarque e os acessos permitidos.',colors:['#e6d7a9','#74a9a9','#286a79']},
  {id:'curitiba',name:'Curitiba',type:'cidade',desc:'Parques, arquitetura e programas culturais pela cidade.',tip:'Escolha atrações próximas para aproveitar melhor o passeio.',colors:['#e5d9b2','#a7a78c','#526d59']},
  {id:'iguacu',name:'Foz do Iguaçu',type:'natureza',desc:'Cataratas, mata atlântica e experiências ao ar livre.',tip:'Consulte os canais oficiais para ingressos e horários.',colors:['#d5e1ba','#80ada1','#367a70']},
  {id:'guaratuba',name:'Guaratuba',type:'litoral',desc:'Faixa de areia, baía e uma atmosfera de descanso.',tip:'Confira a previsão do tempo antes de planejar o dia.',colors:['#f6d1a6','#93b6c5','#528798']}
];
const labels = {cidade:'Cidade',natureza:'Natureza',litoral:'Litoral'};
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem('rota-favorites') || '[]')); } catch { /* keep defaults */ }
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const favoriteFilter = document.querySelector('#favorites');
const cards = document.querySelector('#cards');
const dialog = document.querySelector('#details');
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// Each illustration uses only fixed, local data.
function artwork(place) {
  const [sky,mid,front] = place.colors;
  const scenery = place.type === 'litoral' ? `<path d="M0 90Q70 60 160 90T320 90V160H0Z" fill="${mid}"/><path d="M0 128Q100 95 200 132T320 120V160H0Z" fill="${front}"/><path d="M0 140Q100 125 175 150T320 145V160H0Z" fill="#f6e6bf"/>` : place.type === 'cidade' ? `<path d="M0 110 45 80 90 110 145 70 200 110 260 80 320 110V160H0Z" fill="${mid}"/><path d="M20 160V100L60 68 100 100V160M130 160V95L175 60 220 95V160M245 160V105L280 78 315 105V160" fill="${front}"/>` : `<path d="M0 130 78 35 150 115 240 52 320 130V160H0Z" fill="${mid}"/><path d="M0 150 100 92 180 145 260 100 320 144V160H0Z" fill="${front}"/>`;
  return `<svg aria-hidden="true" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice"><rect width="320" height="160" fill="${sky}"/><circle cx="248" cy="40" r="23" fill="#fff1c9"/>${scenery}</svg>`;
}
function render() {
  const filtered = places.filter(place => normalize(place.name).includes(normalize(search.value.trim())) && (category.value === 'all' || place.type === category.value) && (favoriteFilter.getAttribute('aria-pressed') === 'false' || favorites.has(place.id)));
  document.querySelector('#favorite-count').textContent = favorites.size;
  document.querySelector('#result-count').textContent = `${filtered.length} destino(s) encontrado(s)`;
  cards.innerHTML = filtered.length ? filtered.map(place => `<article class="card"><div class="card-art">${artwork(place)}<button class="fav" data-favorite="${place.id}" aria-label="Favoritar ${place.name}" aria-pressed="${favorites.has(place.id)}">${favorites.has(place.id) ? '♥' : '♡'}</button></div><div class="card-content"><span class="eyebrow">${labels[place.type]}</span><h3>${place.name}</h3><p>${place.desc}</p><button class="btn outline" data-details="${place.id}">Ver detalhes ↗</button></div></article>`).join('') : '<p class="empty">Nenhum destino encontrado. Experimente outros filtros.</p>';
}
search.addEventListener('input', render);
category.addEventListener('change', render);
favoriteFilter.addEventListener('click', () => {favoriteFilter.setAttribute('aria-pressed', String(favoriteFilter.getAttribute('aria-pressed') === 'false'));render();});
cards.addEventListener('click', event => {
  const favorite = event.target.closest('[data-favorite]');
  const details = event.target.closest('[data-details]');
  if (favorite) {
    const id = favorite.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    try { localStorage.setItem('rota-favorites', JSON.stringify([...favorites])); } catch { /* session still works */ }
    render(); (cards.querySelector(`[data-favorite="${id}"]`) || favoriteFilter).focus();
  }
  if (details) {
    const place = places.find(item => item.id === details.dataset.details);
    document.querySelector('#dialog-title').textContent = place.name;
    document.querySelector('#dialog-type').textContent = labels[place.type];
    document.querySelector('#dialog-text').textContent = place.desc;
    document.querySelector('#dialog-tip').textContent = place.tip;
    dialog.showModal();
  }
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
const newsletter = document.querySelector('#newsletter-form');
newsletter.addEventListener('submit', event => {
  event.preventDefault(); const status = newsletter.querySelector('.status');
  const email = newsletter.elements.email.value.trim().toLowerCase();
  try {
    const emails = JSON.parse(localStorage.getItem('rota-newsletter') || '[]');
    if (emails.includes(email)) { status.textContent = 'Este e-mail já está registrado localmente.'; return; }
    emails.push(email); localStorage.setItem('rota-newsletter', JSON.stringify(emails));
    newsletter.reset(); status.textContent = 'Inscrição local registrada. Nenhum e-mail será enviado.';
  } catch { status.textContent = 'Não foi possível salvar a inscrição.'; }
});
render();
