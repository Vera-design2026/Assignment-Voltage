import { readFileSync } from 'node:fs';
const bits: string = readFileSync('binary-data.txt', 'utf8');

let message: string = '';

for (let i = 0; i < bits.length; i = i + 8) {
    const piece: string = bits.slice(i, i + 8);
    const number: number = Number.parseInt(piece, 2);
    const letter: string = String.fromCodePoint(number);

    message = message + letter;
}

console.log(message);