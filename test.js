// Run with: node test.js
import Stack from "./src/ds/Stack.js";
import CircularQueue from "./src/ds/CircularQueue.js";
import { validateUrl } from "./src/validate.js";

let passed = 0;
let total = 0;

// Print one test result
function check(name, expected, actual) {
  total++;
  const ok = JSON.stringify(expected) === JSON.stringify(actual);
  if (ok) passed++;
  console.log("Test " + total + ": " + name);
  console.log("  Expected: " + JSON.stringify(expected));
  console.log("  Actual:   " + JSON.stringify(actual));
  console.log("  " + (ok ? "PASS" : "FAIL") + "\n");
}

// Same steps the app uses for Visit / Back / Forward
function makeBrowser() {
  return { current: "home.com", back: new Stack(), fwd: new Stack(), recent: new CircularQueue(5) };
}
function visit(b, url) {
  b.back.push(b.current);
  b.fwd.clear();
  b.recent.enqueue(url);
  b.current = url;
}
function goBack(b) {
  if (b.back.isEmpty()) return "Error";
  b.fwd.push(b.current);
  b.current = b.back.pop();
  return b.current;
}
function goForward(b) {
  if (b.fwd.isEmpty()) return "Error";
  b.back.push(b.current);
  b.current = b.fwd.pop();
  return b.current;
}

// 1. Stack push / pop / peek (LIFO)
const s = new Stack();
s.push("a.com"); s.push("b.com"); s.push("c.com");
check("Stack pop returns last pushed", ["c.com", "b.com"], [s.pop(), s.peek()]);

// 2. Edge: pop on empty stack
check("Pop on empty stack returns null", null, new Stack().pop());

// 3. Visit then Back
let b = makeBrowser();
visit(b, "a.com"); visit(b, "b.com");
check("Back after two visits", "a.com", goBack(b));

// 4. Back then Forward
check("Forward after Back", "b.com", goForward(b));

// 5. Edge: Back / Forward on empty stacks
b = makeBrowser();
check("Back and Forward with empty stacks", ["Error", "Error"], [goBack(b), goForward(b)]);

// 6. New visit clears forward stack
b = makeBrowser();
visit(b, "a.com"); visit(b, "b.com"); goBack(b); visit(b, "c.com");
check("Visit clears forward stack", [], b.fwd.toArray());

// 7. Edge: circular queue overwrites oldest when full
const q = new CircularQueue(5);
for (let i = 1; i <= 7; i++) q.enqueue("site" + i + ".com");
check("Queue keeps only last 5", ["site3.com", "site4.com", "site5.com", "site6.com", "site7.com"], q.toArray());

// 8. Queue full flag
check("Queue isFull after 5 items", true, q.isFull());

// 9. Input checks
const longUrl = "a".repeat(101);
check(
  "URL validation (empty, spaces, too long, valid)",
  ["URL cannot be empty.", "URL cannot contain spaces.", "URL is too long (max 100 characters).", ""],
  [validateUrl(""), validateUrl("my site.com"), validateUrl(longUrl), validateUrl("google.com")]
);

console.log("Result: " + passed + "/" + total + " tests passed");
