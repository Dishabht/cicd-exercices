// Module de test 
const test = require('node:test');
const assert = require('node:assert');
const { addition, multiplication } = require('../src/calcul');

test('addition', () => {
  assert.strictEqual(addition(2, 3), 5);
});

test('multiplication', () => {
  assert.strictEqual(multiplication(2, 3), 6);
});