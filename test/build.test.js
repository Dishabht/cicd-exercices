const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');

// Ce test ne s'exécute que si le dossier dist/ existe 
const buildExiste = fs.existsSync('dist/calcul.js');

test('le build fonctionne', { skip: !buildExiste }, () => {
  const { addition, multiplication } = require('../dist/calcul');
  assert.strictEqual(addition(2, 3), 5);
  assert.strictEqual(multiplication(2, 3), 6);
});