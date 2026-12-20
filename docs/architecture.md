# Architecture

## Overview

The whole folder is one npm package, used as one thing, with many
sections inside it. `package.json` defines the information of the whole
package: its name, version, entry point, and scripts. Each data
structure lives in its own module file with one responsibility.

## Directory and File Responsibilities

- `src/stack/Stack.js` — the Stack class. Stores items in an internal
  array and only touches the end of the array, which is the top.
- `src/queue/Queue.js` — the Queue class. Stores items in an internal
  array, adds at the rear, and removes from the front.
- `src/linked-list/Node.js` — the Node class, the blueprint for one
  element of the linked list. A node holds a value and a reference
  (`next`) to the next node.
- `src/linked-list/LinkedList.js` — the LinkedList class. It manages
  the whole chain: it creates nodes with `new Node(value)`, connects
  them, and provides all list operations.
- `src/index.js` — the entry point and public interface of the package.
  Like a manager, it defines what to export: Stack, Queue, and
  LinkedList. Node is an internal helper and is not exported.
- `examples/usage.js` — runnable examples of all three data structures.
- `package.json` — package name, version, entry point (`main` and
  `exports` point to `src/index.js`), and npm scripts.

## How Each Structure Is Implemented

### Stack

LIFO: Last In, First Out, like a stack of plates. An internal array
holds the items. `push` adds to the end, `pop` removes from the end,
and `peek` reads the last item without removing it.

### Queue

FIFO: First In, First Out, like a line of people. `enqueue` adds to
the end (rear) of the internal array, and `dequeue` removes from the
start (front) using `shift()`. This is simple and correct; for very
large queues `shift()` is slower because remaining items move forward.

### Linked List

A chain of nodes. The list keeps a `head` reference to the first node
and a `count` of nodes, so `size()` does not need to walk the chain.
Operations walk the chain by following `next` references. Inserting
connects the new node into the chain; removing makes the previous
node jump over the removed node.

## Public Interface

Users import from the package name:

```js
import { Stack, Queue, LinkedList } from 'keneni-data-structures';
```

Node reads `package.json`, follows the entry point to `src/index.js`,
and `index.js` decides which classes the user receives.

## Design Decisions

- ES modules (`import`/`export`) with `"type": "module"`.
- One class per file, each managing its own internal data.
- Empty access returns `undefined` instead of crashing.
- Invalid indexes return `false` or `undefined` instead of crashing.
- No external dependencies; everything is implemented from scratch.
