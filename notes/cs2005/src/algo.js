/* small calculations used both by the demos (in the page) and by the questions (at build time) */
const A={
 /* the class that supplies a method: walk up from the object's class */
 find(H,c,m){while(c){if(H[c].m.includes(m))return c;c=H[c].up}return null},
 /* what a call r.m() does when r is declared as type d and refers to an object of class o */
 call(H,d,o,m){return A.find(H,d,m)?A.find(H,o,m):null},
 isA(H,c,d){while(c){if(c===d)return true;c=H[c].up}return false},
 /* wrap a value into the signed range of a Java integer type */
 wrap(v,bits){const n=2**bits;return((v+n/2)%n+n)%n-n/2},
 freq(words){const m={};words.forEach(w=>m[w]=(m[w]||0)+1);return m},
 /* every order in which two threads can run their steps */
 merges(a,b){if(!a.length)return[b];if(!b.length)return[a];return[...A.merges(a.slice(1),b).map(x=>[a[0],...x]),...A.merges(a,b.slice(1)).map(x=>[b[0],...x])]},
 /* two threads each do load, add, store on a shared counter; the steps are [thread, op] */
 counter(order){let x=0;const reg={};order.forEach(([t,op])=>{if(op==='load')reg[t]=x;else if(op==='add')reg[t]++;else x=reg[t]});return x}
};
if(typeof module!=='undefined'&&module.exports)module.exports=A;
