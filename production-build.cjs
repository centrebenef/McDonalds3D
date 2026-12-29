const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
execFileSync(process.execPath, ['--check', 'public/app.js'], {stdio:'inherit'});
execFileSync(process.execPath, ['tests.cjs'], {stdio:'inherit'});
fs.mkdirSync('dist', {recursive:true});
fs.cpSync('public', 'dist', {recursive:true});
console.log('Production build ready in dist/');
