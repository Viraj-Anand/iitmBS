/* top of the page: step a tiny program and watch the registers */
(()=>{const box=$('#hero');if(!box)return;const P=['mov eax, 5','mov ebx, 3','add eax, ebx','shl eax, 1'],R=[[0,0],[5,0],[5,3],[8,3],[16,3]];let i=0;const out=el('div'),m=say(),ctl=el('div');
const draw=()=>{out.replaceChildren(table([L('Instruction','Instruction'),''],P.map((p,k)=>[p,k===i?'◀':''])),table(['eax','ebx'],[R[i]]));m.textContent=i<4?L('Next instruction is marked.','Agla instruction marked hai.'):L('Program finished.','Program khatam.')};
onLang(()=>{ctl.replaceChildren(row(btn(L('Step','Step'),()=>{if(i<4)i++;draw()}),btn(L('Reset','Reset'),()=>{i=0;draw()},'btn quiet')));draw()});box.append(ctl,out,m)})();
