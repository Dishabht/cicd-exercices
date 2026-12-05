const fs = require('fs');

// On supprime l'ancien dossier dist s'il existe
fs.rmSync('dist', { recursive: true, force: true });

// On copie le code source dans dist/
fs.cpSync('src', 'dist', { recursive: true });

console.log('Build terminé');