import fs from 'node:fs';
const [file] = fs.readdirSync('/input');
const text = fs.readFileSync('/input/' + file, 'utf8');
const result = [...text].reverse().join('').split('\n').reverse().join('\n');
fs.writeFileSync('/output/' + file.slice(0, -2) + 'out', result + (result && !result.endsWith('\n') ? '\n' : ''));
