
import { readFileSync, writeFileSync} from 'node:fs';

const text: string = readFileSync('currents.json', 'utf8');
const currents: number[] = JSON.parse(text);

let bits: string = '';

for (let i = 0; i < currents.length; i = i + 2) {
    const first: number = currents[i];
    const second: number = currents[i + 1];

    if (first < second) {
        bits = bits + '1';
    } else {
        bits = bits + '0';
    }
}

writeFileSync('binary-data.txt', bits, 'utf8');

console.log("Saved " + bits.length +" bits to binary-data.txt")
