import { add, subtract, multiply, greet } from './math.js';

console.log(greet(process.argv[2]));
console.log(`2 + 3 = ${add(2, 3)}`);
console.log(`5 - 2 = ${subtract(5, 2)}`);
console.log(`4 * 5 = ${multiply(4, 5)}`);
