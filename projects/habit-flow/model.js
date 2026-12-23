// Regras de negócio isoladas da interface para facilitar testes e manutenção.
const HabitModel = (() => {
  const categories = ['Estudo', 'Saúde', 'Pessoal', 'Trabalho', 'Outros'];
  function dateKey(date = new Date()) {
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  }
  function lastSeven(date = new Date()) {
    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 6 + i);
      return { key: dateKey(day), label: day.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '') };
    });
  }
  function validHabits(value) {
    if (!Array.isArray(value)) return [];
    return value.filter(h => h && typeof h.id === 'string' && typeof h.name === 'string' && categories.includes(h.category) && Array.isArray(h.completed))
      .map(h => ({ id: h.id, name: h.name, category: h.category, completed: [...new Set(h.completed.filter(d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))] }));
  }
  const completedOn = (habit, day) => habit.completed.includes(day);
  function toggle(habits, id, day) {
    return habits.map(h => h.id === id ? { ...h, completed: completedOn(h, day) ? h.completed.filter(d => d !== day) : [...h.completed, day] } : h);
  }
  function stats(habits, day) {
    const done = habits.filter(h => completedOn(h, day)).length;
    return { done, total: habits.length, percent: habits.length ? Math.round(done / habits.length * 100) : 0 };
  }
  const normalize = str => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function filter(habits, query, mode, day) {
    return habits.filter(h => normalize(h.name + ' ' + h.category).includes(normalize(query.trim())) &&
      (mode === 'all' || (mode === 'done' ? completedOn(h, day) : !completedOn(h, day))));
  }
  return { categories, dateKey, lastSeven, validHabits, completedOn, toggle, stats, filter };
})();
if (typeof module !== 'undefined') module.exports = HabitModel;
