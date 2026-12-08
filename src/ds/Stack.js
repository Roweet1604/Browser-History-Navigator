// One box of the linked list: holds a value and a link to the next box
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

// Stack using a linked list (LIFO: Last In, First Out)
export default class Stack {
  constructor() {
    this.top = null; // top node
    this.size = 0;
  }

  // Add a value on top - O(1)
  push(value) {
    const node = new Node(value);
    node.next = this.top;
    this.top = node;
    this.size++;
  }

  // Remove and return the top value - O(1)
  pop() {
    if (this.isEmpty()) return null;
    const value = this.top.value;
    this.top = this.top.next;
    this.size--;
    return value;
  }

  // Look at the top value without removing it
  peek() {
    return this.isEmpty() ? null : this.top.value;
  }

  isEmpty() {
    return this.top === null;
  }

  // Remove everything
  clear() {
    this.top = null;
    this.size = 0;
  }

  // Copy values into an array (top first) only for display
  toArray() {
    const arr = [];
    let i = 0;
    let current = this.top;
    while (current !== null) {
      arr[i] = current.value;
      i++;
      current = current.next;
    }
    return arr;
  }
}
