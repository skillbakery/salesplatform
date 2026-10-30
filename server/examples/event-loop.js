// Supplied with Lab 10. Run: node examples/event-loop.js
// Predict the print order BEFORE running it, then compare.
import fs from 'node:fs';

console.log('sync: start of script');

setTimeout(() => console.log('timer callback (timers phase)'), 0);

setImmediate(() => console.log('immediate callback (check phase)'));

Promise.resolve().then(() => console.log('promise callback (microtask queue)'));

process.nextTick(() => console.log('nextTick callback (process.nextTick queue)'));

fs.readFile(new URL('../package.json', import.meta.url), () => {
  console.log('file read finished (poll phase)');
  // Inside an I/O callback the order is guaranteed: check phase before timers.
  setTimeout(() => console.log('  timer scheduled from I/O'), 0);
  setImmediate(() => console.log('  immediate scheduled from I/O - always first'));
});

console.log('sync: end of script - the call stack is now empty');

// Expected: both sync lines first - nothing asynchronous runs while the stack is
// busy. Then the two queued callbacks (promise and nextTick): in an ES module the
// module body itself runs inside a promise job, so the promise callback prints
// before nextTick; in a CommonJS file nextTick would print first. Then the event
// loop phases. At the top level the timer-versus-immediate order can vary from
// run to run; inside the I/O callback the immediate always wins.
