// Binary search tree: insert/search/remove average O(log n), in-order = sorted.
class N{constructor(v){this.value=v;this.left=this.right=null;}}
export class BinarySearchTree{
 #root=null;#count=0;
 insert(v){const add=n=>!n?(this.#count++,new N(v)):v<n.value?(n.left=add(n.left),n):v>n.value?(n.right=add(n.right),n):n;this.#root=add(this.#root);}
 has(v){let n=this.#root;while(n){if(v===n.value)return true;n=v<n.value?n.left:n.right;}return false;}
 remove(v){const del=n=>{if(!n)return null;if(v<n.value)n.left=del(n.left);else if(v>n.value)n.right=del(n.right);else{this.#count--;if(!n.left)return n.right;if(!n.right)return n.left;let s=n.right;while(s.left)s=s.left;n.value=s.value;this.#count++;n.right=del.call(this,s.value);}return n;};const before=this.#count;this.#root=del(this.#root);return this.#count<before;}
 inOrder(){const out=[];(function walk(n){if(n){walk(n.left);out.push(n.value);walk(n.right);}})(this.#root);return out;}
 size(){return this.#count;} isEmpty(){return !this.#count;} clear(){this.#root=null;this.#count=0;}
}
