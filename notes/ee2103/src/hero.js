/* top of the page: a 4 bit counter that advances on each clock press */
(()=>{const box=$('#hero');if(!box)return;let n=0;const out=el('div'),m=say(),ctl=el('div');
const draw=()=>{out.replaceChildren(table(['q3','q2','q1','q0'],[[...n.toString(2).padStart(4,'0')]]));m.textContent=L(`Count ${n} of 15`,`Ginti ${n} / 15`)};
onLang(()=>{ctl.replaceChildren(row(btn(L('Clock edge','Clock edge'),()=>{n=(n+1)%16;draw()}),btn(L('Reset','Reset'),()=>{n=0;draw()},'btn quiet')));draw()});box.append(ctl,out,m)})();
