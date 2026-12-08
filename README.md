# Browser History Navigator

A React app that copies a browser's Back/Forward buttons using two stacks and keeps the last 5 visited pages in a circular queue.

## Features
1. **Visit URL**: opens a new page. The current page goes on the back stack, and the forward stack is cleared.
2. **Back**: goes to the previous page.
3. **Forward**: goes to the next page.
4. **Show Stacks**: highlights the Back Stack and Forward Stack columns. Both stacks are always on screen, with the top item and a count marked.
5. **Recent History**: highlights the 5 recent-history slots, which are always on screen with the oldest and newest marked.
6. **Exit**: shows an exit screen with a Restart button.

**Layout:** a full-screen browser-style window. The browser bar holds menu items 1 to 6 (press Enter in the address bar to visit). Below it are three columns (Back Stack | Current Page | Forward Stack), the Recent History slots, and a "How it works" strip that highlights the last action.

Input checks: empty URL, URL with spaces, URL over 100 characters, Back/Forward with an empty stack, and a message when recent history is full.

## Data Structures
| Structure | File | Used for |
|---|---|---|
| Stack (linked list) | `src/ds/Stack.js` | Back stack and forward stack (LIFO) |
| Circular Queue (array of size 5) | `src/ds/CircularQueue.js` | Recent history. When it is full, the oldest entry is replaced (FIFO) |

Both are written from scratch without push/pop/shift.

## How to Run
```bash
npm install      # install once
npm run dev      # start the app, then open the link it shows
node test.js     # run the test cases
npm run build    # make a production build in dist/
```
