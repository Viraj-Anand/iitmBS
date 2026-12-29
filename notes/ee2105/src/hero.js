/* top of the page: test a two input AND gate that has a hidden fault */
(()=>{const box=$('#hero');if(!box)return;let a=0,b=0,f=0,k=0;const out=el('div'),m=say(),ctl=el('div');
const draw=()=>{const good=a&b,got=f?good|a:good;out.replaceChildren(table(['a','b',L('expected','hona chahiye'),L('measured','mila')],[[a,b,good,got]]));m.textContent=good!==got?L('Mismatch: this vector exposes the fault.','Fark: ye vector fault pakadta hai.'):L('Matches. Try another input.','Mil gaya. Doosra input aazmao.')};
onLang(()=>{ctl.replaceChildren(row(btn('a',()=>{a=1-a;draw()}),btn('b',()=>{b=1-b;draw()}),btn(L('New chip','Nayi chip'),()=>{f=++k%2;draw()},'btn quiet')));draw()});f=1;k=1;draw();box.append(ctl,out,m)})();
