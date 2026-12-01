import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, greet } from '../src/math.js';

test('add sums two numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('subtract subtracts two numbers', () => {
  assert.equal(subtract(5, 2), 3);
});

test('multiply multiplies two numbers', () => {
  assert.equal(multiply(4, 5), 20);
});

test('greet uses a default name', () => {
  assert.equal(greet(), 'Hello, world!');
  assert.equal(greet('Umar'), 'Hello, Umar!');
});
