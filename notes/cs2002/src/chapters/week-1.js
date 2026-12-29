(()=>{let k='alias';const out=el('div'),m=say();
  const C={alias:['B = A',[[1,2],9],[[1,2],9]],shallow:['B = A.copy()',null,null],deep:['B = copy.deepcopy(A)',null,null]};
  function draw(){const A0=[[1,2],3];let B=k==='alias'?A0:k==='shallow'?[...A0]:JSON.parse(JSON.stringify(A0));B[1]=9;B[0].push(7);const s=v=>JSON.stringify(v).replace(/,/g,', ');
    out.replaceChildren(row(choice('copy',[['B = A','alias'],['A.copy()','shallow'],['deepcopy','deep']],k,v=>{k=v;draw()})),pre(`A = [[1, 2], 3]\n${C[k][0]}\nB[1] = 9\nB[0].append(7)\n\nA is ${s(A0)}\nB is ${s(B)}`));
    m.textContent={alias:L('One list with two names: every change shows in A.','Ek list, do naam: har badlav A mein dikhta hai.'),shallow:L('B[1] changed only B, but the inner list is shared, so 7 shows in A too.','B[1] sirf B mein badla, par andar ki list shared hai, to 7 A mein bhi.'),deep:L('Nothing is shared, so A is untouched.','Kuch shared nahi, A jaisa tha waisa.')}[k]}
  body('d-alias').append(out,m);onLang(draw)})();
(()=>{let a=462,b=180;const out=el('div'),m=say();
  function draw(){const r=A.gcd(a,b);out.replaceChildren(tbl(['a','b'],r.steps));m.textContent=L(`gcd = ${r.g}. Euclid took ${r.steps.length-1} remainders. Trying every number up to min(a, b) takes ${Math.min(a,b)} rounds.`,`gcd = ${r.g}. Euclid ne ${r.steps.length-1} remainder liye. min(a, b) tak sab try karo to ${Math.min(a,b)} round.`)}
  body('d-gcd').append(slider('a',2,999,1,a,v=>String(v),v=>{a=v;draw()}),slider('b',2,999,1,b,v=>String(v),v=>{b=v;draw()}),out,m);onLang(draw)})();
