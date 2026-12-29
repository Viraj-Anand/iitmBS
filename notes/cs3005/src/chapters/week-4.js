(()=>{const code=['for (int i = 1; i <= 3; i++) {','  for (int j = 1; j <= 3; j++) {','    if (j == i) continue;','    if (j > i + 1) break;','    printf("%d%d ", i, j);','  }','}'],st=[];let out='';
  for(let i=1;i<=3;i++){for(let j=1;j<=3;j++){
    if(j===i){st.push([2,{i,j,output:out||'-'},'j equals i: continue to the next j.','j aur i barabar: agle j par.']);continue}
    if(j>i+1){st.push([3,{i,j,output:out||'-'},'j is more than i+1: break leaves only the inner loop.','j, i+1 se bada: break sirf andar wala loop chhodta hai.']);break}
    out+=i+''+j+' ';st.push([4,{i,j,output:out},'Neither test is true, so the pair is printed.','Dono test false, pair chhapta hai.'])}}
  tracer('d-loop',[['loop',code,st]])})();
(()=>{let v=2;const src=['switch (x) {','  case 1: printf("A");','  case 2: printf("B");','  case 3: printf("C"); break;','  case 4: printf("D");','  default: printf("E");','}'];
  const pre=el('pre',{class:'c'}),m=say(),w=el('div',{class:'tr'},pre,el('div'));
  const draw=()=>{const R={1:[1,2,3],2:[2,3],3:[3],4:[4,5]},on=R[v]||[5],out={1:'ABC',2:'BC',3:'C',4:'DE'}[v]||'E';
    pre.replaceChildren(...src.map((t,i)=>el('span',{text:t,class:on.includes(i)?'on':''})));
    m.textContent=L(`x = ${v} prints ${out}. Execution starts at the matching label and runs down until break or the end.`,`x = ${v} par ${out} chhapta hai. Matching label se shuru hokar break ya ant tak chalta hai.`)};
  body('d-switch').append(row(choice('x',[1,2,3,4,7].map(n=>['x = '+n,n]),v,n=>{v=n;draw()})),w,m);onLang(draw)})();
