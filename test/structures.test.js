import {test} from 'node:test';import assert from 'node:assert/strict';
import {Stack,Queue,LinkedList,PriorityQueue,BinarySearchTree} from '../src/index.js';
test('stack LIFO + iterable',()=>{const s=new Stack();s.push(1);s.push(2);assert.equal(s.pop(),2);assert.deepEqual([...s],[1]);});
test('queue FIFO',()=>{const q=new Queue();q.enqueue('a');q.enqueue('b');assert.equal(q.dequeue(),'a');assert.deepEqual(q.toArray(),['b']);});
test('linked list',()=>{const l=new LinkedList();l.append(2);l.prepend(1);assert.deepEqual(l.toArray(),[1,2]);});
test('priority queue smallest first',()=>{const p=new PriorityQueue();p.enqueue('low',5);p.enqueue('urgent',1);p.enqueue('mid',3);assert.deepEqual([p.dequeue(),p.dequeue(),p.dequeue()],['urgent','mid','low']);});
test('bst sorted in-order + remove',()=>{const t=new BinarySearchTree();[5,2,8,1].forEach(v=>t.insert(v));assert.deepEqual(t.inOrder(),[1,2,5,8]);assert.ok(t.has(8));t.remove(5);assert.deepEqual(t.inOrder(),[1,2,8]);});
