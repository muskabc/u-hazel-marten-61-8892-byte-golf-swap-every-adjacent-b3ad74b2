import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const [file] = readdirSync('/input');
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
