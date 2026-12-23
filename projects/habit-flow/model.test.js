const { test } = require('node:test');
const assert = require('node:assert/strict');
const M = require('./model');
const sample = [{ id:'1', name:'Francês', category:'Estudo', completed:[] }];
test('toggle is date-specific and does not mutate original', () => {
  const next = M.toggle(sample, '1', '2026-12-23');
  assert.equal(M.stats(next,'2026-12-23').percent,100);
  assert.equal(M.stats(next,'2026-12-24').percent,0);
  assert.equal(sample[0].completed.length,0);
  assert.deepEqual(M.toggle(next,'1','2026-12-23'), sample);
});
test('search ignores accents and filters by completion', () => {
  assert.equal(M.filter(sample,'frances','pending','2026-12-23').length,1);
  assert.equal(M.filter(sample,'','done','2026-12-23').length,0);
});
test('empty state, week boundaries and corrupt data', () => {
  assert.equal(M.stats([],'x').percent,0);
  assert.equal(M.lastSeven(new Date(2026,0,2))[0].key,'2025-12-27');
  assert.deepEqual(M.validHabits([null,{},...sample]),sample);
});
