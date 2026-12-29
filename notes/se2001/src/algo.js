/* calculations used both by the demos (in the page) and by the questions (at build time) */
const A={
 /* 'rwxr-x---' to '750' */
 oct:s=>[0,3,6].map(i=>(s[i]!=='-'?4:0)+(s[i+1]!=='-'?2:0)+(s[i+2]!=='-'?1:0)).join(''),
 rwx:o=>[...String(o)].map(d=>(d&4?'r':'-')+(d&2?'w':'-')+(d&1?'x':'-')).join(''),
 /* permissions of a new file or directory under a umask: the mask removes bits */
 umask:(mask,dir)=>[...mask].map(d=>(dir?7:6)&~Number(d)).join(''),
 grep:(lines,re,o={})=>lines.filter(l=>new RegExp(re,o.i?'i':'').test(l)!==!!o.v),
 /* does a cron field (such as *, 5, 1-5, *\/15, 1,3) match the number n, in a field starting at lo */
 field:(f,n,lo)=>f.split(',').some(p=>{const[r,s]=p.split('/');const[a,b]=r==='*'?[lo,99]:r.split('-').map(Number);const end=b===undefined?(s?99:a):b;return n>=a&&n<=end&&(n-a)%(s?+s:1)===0}),
 /* how many times a day a job with these minute and hour fields runs */
 perDay:(min,hour)=>{let m=0,h=0;for(let i=0;i<60;i++)if(A.field(min,i,0))m++;for(let i=0;i<24;i++)if(A.field(hour,i,0))h++;return m*h},
 raid:(level,n,size)=>({0:n*size,1:size,5:(n-1)*size,6:(n-2)*size,10:n*size/2})[level]
};
if(typeof module!=='undefined'&&module.exports)module.exports=A;
