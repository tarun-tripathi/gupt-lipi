const test=require('node:test');
const assert=require('node:assert');
const {S}=require('../symbols.js');

test('all 26 letters have a symbol',()=>{
  assert.strictEqual(Object.keys(S).sort().join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
});

test('no two letters share a symbol',()=>{
  assert.strictEqual(new Set(Object.values(S)).size,26);
});
