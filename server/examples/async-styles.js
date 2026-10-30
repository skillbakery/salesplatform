// The same job written three ways: read package.json and print the project name.
// Run: node examples/async-styles.js
import fs from 'node:fs';
import { readFile } from 'node:fs/promises';

const file = new URL('../packagex.json', import.meta.url);

// 1. Callback style: the result arrives as an argument to a function you pass in.
fs.readFile(file, 'utf8', (error, text) => {
  if (error) {
    console.error('callback error:', error.message);
    return;
  }
  console.log('callback:', JSON.parse(text).name);
});

// 2. Promise style: readFile returns a promise; chain .then() and .catch().
readFile(file, 'utf8')
  .then((text) => console.log('promise:', JSON.parse(text).name))
  .catch((error) => console.error('promise error:', error.message));

// 3. async/await style: the same promise, written as if it were sequential code.
async function main() {
  try {
    const text = await readFile(file, 'utf8');
    console.log('async/await:', JSON.parse(text).name);
  } catch (error) {
    console.error('async/await error:', error.message);
  }
}

main();
