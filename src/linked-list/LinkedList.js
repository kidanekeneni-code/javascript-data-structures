import { Node } from './Node.js';

export class LinkedList {
  constructor() {
    this.head = null;
    this.count = 0;
  }

  append(value) {
    const node = new Node(value);
    if (this.head === null) {
      this.head = node;
    } else {
      let current = this.head;
      while (current.next !== null) {
        current = current.next;
      }
      current.next = node;
    }
    this.count++;
  }

  prepend(value) {
    const node = new Node(value);
    node.next = this.head;
    this.head = node;
    this.count++;
  }

  insertAt(index, value) {
    if (index < 0 || index > this.count) {
      return false;
    }
    if (index === 0) {
      this.prepend(value);
      return true;
    }
    const node = new Node(value);
    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }
    node.next = current.next;
    current.next = node;
    this.count++;
    return true;
  }

  remove(value) {
    if (this.head === null) {
      return false;
    }
    if (this.head.value === value) {
      this.head = this.head.next;
      this.count--;
      return true;
    }
    let current = this.head;
    while (current.next !== null && current.next.value !== value) {
      current = current.next;
    }
    if (current.next === null) {
      return false;
    }
    current.next = current.next.next;
    this.count--;
    return true;
  }

  removeAt(index) {
    if (index < 0 || index >= this.count) {
      return undefined;
    }
    if (index === 0) {
      const value = this.head.value;
      this.head = this.head.next;
      this.count--;
      return value;
    }
    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }
    const value = current.next.value;
    current.next = current.next.next;
    this.count--;
    return value;
  }

  find(value) {
    let current = this.head;
    while (current !== null) {
      if (current.value === value) {
        return current.value;
      }
      current = current.next;
    }
    return undefined;
  }

  get(index) {
    if (index < 0 || index >= this.count) {
      return undefined;
    }
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current.next;
    }
    return current.value;
  }

  size() {
    return this.count;
  }

  isEmpty() {
    return this.count === 0;
  }

  clear() {
    this.head = null;
    this.count = 0;
  }

  toArray() {
    const result = [];
    let current = this.head;
    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }
}