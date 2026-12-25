import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input')) {
  const text = readFileSync('/input/' + file, 'utf8');
  const result = Array.from(text).reverse().join('').split('\n').reverse().join('\n');
  writeFileSync('/output/' + file.slice(0, -2) + 'out', result + (result && !result.endsWith('\n') ? '\n' : ''));
}
