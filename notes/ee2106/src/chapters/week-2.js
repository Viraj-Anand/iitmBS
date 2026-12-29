(()=>{const box=body('d-stack'),out=el('div'),m=say(),ctl=el('div');let s=[],n=10;
const draw=()=>{out.replaceChildren(table([L('Address','Address'),L('Value','Value')],s.map((v,i)=>[1000-4*(i+1),v]).reverse()));m.textContent=`esp = ${1000-4*s.length}`};
onLang(()=>{ctl.replaceChildren(row(btn('push',()=>{if(s.length<8){s.push(n);n+=10}draw()}),btn('pop',()=>{s.pop();draw()}),btn(L('Reset','Reset'),()=>{s=[];n=10;draw()},'btn quiet')));draw()});box.append(ctl,out,m)})();
