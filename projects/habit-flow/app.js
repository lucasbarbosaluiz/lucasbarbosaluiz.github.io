'use strict';
const M = HabitModel;
const $ = id => document.getElementById(id);
const key = 'habitflow-v1';
let filter = 'all';
let today = M.dateKey();
const sample = [
  {id:'example1',name:'Estudar JavaScript',category:'Estudo',completed:[]},
  {id:'example2',name:'Ir à academia',category:'Saúde',completed:[]},
  {id:'example3',name:'Praticar francês',category:'Estudo',completed:[]}
];
function read() {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? sample : M.validHabits(JSON.parse(stored));
  } catch { $('message').textContent = 'Não foi possível recuperar os dados locais.'; return []; }
}
let habits = read();
function save(message) {
  try { localStorage.setItem(key, JSON.stringify(habits)); $('message').textContent = message; }
  catch { $('message').textContent = message + ' Não foi possível salvar no navegador.'; }
}
function render() {
  today = M.dateKey();
  $('date').textContent = new Date().toLocaleDateString('pt-BR', {weekday:'long',day:'numeric',month:'long'});
  const progress = M.stats(habits, today);
  $('progress-text').textContent = progress.done + ' de ' + progress.total;
  $('ring').style.setProperty('--pct', progress.percent + '%');
  $('percentage').textContent = progress.percent + '%';
  const visible = M.filter(habits, $('search').value, filter, today);
  $('count').textContent = visible.length + ' de ' + habits.length;
  $('habits').replaceChildren();
  $('empty').hidden = !!visible.length;
  $('empty').textContent = habits.length ? 'Nenhum hábito corresponde à busca.' : 'Adicione um hábito para começar.';
  for (const h of visible) {
    const item = $('habit-template').content.cloneNode(true);
    const input = item.querySelector('input');
    input.checked = M.completedOn(h, today);
    item.querySelector('.habit-name').textContent = h.name;
    item.querySelector('.habit-category').textContent = h.category;
    input.addEventListener('change', () => {
      habits = M.toggle(habits, h.id, M.dateKey());
      save('Progresso atualizado.'); render();
    });
    const remove = item.querySelector('.remove');
    remove.setAttribute('aria-label', 'Excluir hábito ' + h.name);
    remove.addEventListener('click', () => {
      if (!confirm('Excluir "' + h.name + '" e seu histórico?')) return;
      habits = habits.filter(entry => entry.id !== h.id);
      save('Hábito excluído.'); render();
    });
    $('habits').append(item);
  }
  $('week').replaceChildren();
  for (const day of M.lastSeven()) {
    const count = M.stats(habits, day.key).done;
    const el = document.createElement('div');
    el.className = 'day' + (day.key === today ? ' today' : '');
    el.setAttribute('aria-label', day.key + ': ' + count + ' concluídos');
    const track = document.createElement('div'); track.className = 'bar-track';
    const bar = document.createElement('div'); bar.className = 'bar'; bar.style.setProperty('--height', (habits.length ? count/habits.length*100 : 0) + '%');
    const value = document.createElement('span'); value.textContent = count;
    const label = document.createElement('span'); label.textContent = day.label;
    track.append(bar); el.append(track, value, label); $('week').append(el);
  }
}
$('add-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('name').value.trim();
  if (!name) { $('message').textContent = 'Informe o nome do hábito.'; return; }
  const id = globalThis.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2);
  habits.push({ id, name, category: $('category').value, completed: [] });
  $('add-form').reset(); $('search').value = ''; setFilter('all');
  save('Hábito adicionado.'); render(); $('name').focus();
});
function setFilter(mode) {
  filter = mode;
  document.querySelectorAll('[data-filter]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === mode)));
}
document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => { setFilter(btn.dataset.filter); render(); }));
$('search').addEventListener('input', render);
window.addEventListener('focus', render);
setInterval(() => { if (M.dateKey() !== today) render(); }, 30000);
render();
