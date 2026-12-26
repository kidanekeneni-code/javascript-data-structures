// Min-heap: smallest priority leaves first. enqueue/dequeue O(log n).
export class PriorityQueue {
  #heap=[];
  enqueue(value,priority=0){this.#heap.push({value,priority});this.#up(this.#heap.length-1);}
  dequeue(){if(!this.#heap.length)return undefined;const top=this.#heap[0].value,last=this.#heap.pop();if(this.#heap.length){this.#heap[0]=last;this.#down(0);}return top;}
  peek(){return this.#heap[0]?.value;} size(){return this.#heap.length;} isEmpty(){return !this.#heap.length;} clear(){this.#heap.length=0;}
  #up(i){while(i>0){const p=(i-1)>>1;if(this.#heap[p].priority<=this.#heap[i].priority)break;[this.#heap[p],this.#heap[i]]=[this.#heap[i],this.#heap[p]];i=p;}}
  #down(i){for(;;){let m=i;const l=2*i+1,r=l+1;if(l<this.#heap.length&&this.#heap[l].priority<this.#heap[m].priority)m=l;if(r<this.#heap.length&&this.#heap[r].priority<this.#heap[m].priority)m=r;if(m===i)break;[this.#heap[m],this.#heap[i]]=[this.#heap[i],this.#heap[m]];i=m;}}
}
