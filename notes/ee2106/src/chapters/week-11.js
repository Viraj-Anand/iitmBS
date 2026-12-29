(()=>{const box=body('d-stuck'),N=['RegWrite','MemWrite','ALUSrc'],U={add:[1,0,0],addi:[1,0,1],lw:[1,0,1],sw:[0,1,1]},out=el('div'),m=say(),ctl=el('div');let s=0,v=0;
const draw=()=>{out.replaceChildren(table([L('Instruction','Instruction'),L('Needs','Chahiye'),L('Result','Nateeja')],Object.entries(U).map(([k,u])=>[k,u[s],u[s]===v?'ok':L('broken','tootega')])));m.textContent=`${N[s]} stuck-at-${v}`};
onLang(()=>{ctl.replaceChildren(row(...N.map((n,i)=>btn(n,()=>{s=i;draw()},'btn quiet'))),row(btn('sa0',()=>{v=0;draw()}),btn('sa1',()=>{v=1;draw()})));draw()});box.append(ctl,out,m)})();
(()=>{const box=body('d-cache'),out=el('div'),m=say(),ctl=el('div');let line=[null,null,null,null],h=0,n=0,last='';
const get=b=>{const i=b%4,hit=line[i]===b;line[i]=b;n++;if(hit)h++;last=`${b} → ${i}: ${hit?'hit':'miss'}`;draw()};
const draw=()=>{out.replaceChildren(table(['0','1','2','3'],[line.map(x=>x===null?'-':x)]));m.textContent=last?`${last}. Hits ${h}/${n}`:L('Ask for a block.','Block maango.')};
onLang(()=>{ctl.replaceChildren(row(...[0,1,2,4,5,8].map(b=>btn(L('block ','block ')+b,()=>get(b),'btn quiet')),btn(L('Clear','Saaf'),()=>{line=[null,null,null,null];h=n=0;last='';draw()})));draw()});box.append(ctl,out,m)})();
