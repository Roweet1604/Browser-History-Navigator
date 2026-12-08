// Circular queue on a fixed-size array (FIFO: First In, First Out)
// When it is full, the newest entry overwrites the oldest one.
export default class CircularQueue {
  constructor(capacity = 5) {
    this.capacity = capacity;
    this.items = new Array(capacity); // fixed size array
    this.front = 0; // index of the oldest item
    this.rear = 0;  // index where the next item goes
    this.count = 0; // how many items are stored
  }

  isEmpty() {
    return this.count === 0;
  }

  isFull() {
    return this.count === this.capacity;
  }

  // Add an item. Returns true if an old item was replaced.
  enqueue(value) {
    const wasFull = this.isFull();
    this.items[this.rear] = value;
    this.rear = (this.rear + 1) % this.capacity; // wrap around
    if (wasFull) {
      this.front = (this.front + 1) % this.capacity; // oldest is gone
    } else {
      this.count++;
    }
    return wasFull;
  }

  // Copy items oldest -> newest only for display
  toArray() {
    const arr = [];
    for (let i = 0; i < this.count; i++) {
      arr[i] = this.items[(this.front + i) % this.capacity];
    }
    return arr;
  }
}
