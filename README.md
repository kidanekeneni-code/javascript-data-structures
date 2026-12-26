# JavaScript Data Structures Library

A reusable JavaScript library that implements three classic data structures:
Stack, Queue, and a singly Linked List. It is built as an npm package
with ES modules, so it can be imported into any Node.js project.

## Features

- Stack with LIFO (Last In, First Out) behavior
- Queue with FIFO (First In, First Out) behavior
- Singly Linked List with a separate Node class
- Modular structure: each data structure in its own file
- No external dependencies

## Installation

```bash
npm install keneni-data-structures
```

Or clone the repository and run the example:

```bash
git clone https://github.com/kidanekeneni-code/javascript-data-structures.git
cd javascript-data-structures
npm run example
```

## Usage

Import the data structures by package name:

```js
import { Stack, Queue, LinkedList } from 'keneni-data-structures';
```

### Stack

```js
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log(stack.peek());    // 30
console.log(stack.pop());     // 30
console.log(stack.size());    // 2
console.log(stack.isEmpty()); // false
stack.clear();
```

Stack methods: `push(value)`, `pop()`, `peek()`, `isEmpty()`, `size()`, `clear()`.
`pop()` and `peek()` return `undefined` when the stack is empty.

### Queue

```js
const queue = new Queue();
queue.enqueue('A');
queue.enqueue('B');
queue.enqueue('C');
console.log(queue.front());   // 'A'
console.log(queue.rear());    // 'C'
console.log(queue.dequeue()); // 'A'
console.log(queue.size());    // 2
console.log(queue.isEmpty()); // false
queue.clear();
```

Queue methods: `enqueue(value)`, `dequeue()`, `front()`, `rear()`,
`isEmpty()`, `size()`, `clear()`. `dequeue()`, `front()`, and `rear()`
return `undefined` when the queue is empty.

### Linked List

```js
const list = new LinkedList();
list.append(10);
list.append(20);
list.prepend(5);
list.insertAt(2, 15);
console.log(list.toArray());   // [5, 10, 15, 20]
console.log(list.get(2));      // 15
console.log(list.find(20));    // 20
console.log(list.remove(10));  // true
console.log(list.removeAt(0)); // 5
console.log(list.size());      // 2
console.log(list.isEmpty());   // false
list.clear();
```

Linked List methods: `append(value)`, `prepend(value)`,
`insertAt(index, value)`, `remove(value)`, `removeAt(index)`,
`find(value)`, `get(index)`, `size()`, `isEmpty()`, `clear()`, `toArray()`.

## Project Structure

```text
src/
  stack/Stack.js
  queue/Queue.js
  linked-list/Node.js
  linked-list/LinkedList.js
  index.js
examples/usage.js
docs/architecture.md
```

## License

MIT License. See the LICENSE file.

## New in 1.1.0
`PriorityQueue` (min-heap, urgent first) and `BinarySearchTree` (sorted in-order walk), iterable Stack/Queue, full test suite (`npm test`) and CI on every push.

| Structure | Add | Remove | Search |
|---|---|---|---|
| Stack / Queue | O(1) | O(1)* | O(n) |
| LinkedList | O(1) prepend | O(n) | O(n) |
| PriorityQueue | O(log n) | O(log n) | O(1) peek |
| BinarySearchTree | O(log n) avg | O(log n) avg | O(log n) avg |
