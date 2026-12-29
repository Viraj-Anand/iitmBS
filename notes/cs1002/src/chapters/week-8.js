(()=>{
  const lines=['5 10','7 3','2 8'];let i=0,total=0;const pic=el('div'),m=say();
  function draw(){
    pic.replaceChildren(el('pre',{text:'total = 0\nwith open("f.txt") as f:\n    for line in f:\n        total += int(line.split()[0])'}),
      tab([L('line read','line padhi gayi'),L('total so far','abhi tak total')],lines.slice(0,i).map((ln,k)=>[ln,lines.slice(0,k+1).reduce((t,l)=>t+ +l.split(' ')[0],0)])));
    m.textContent=i===0?L('Press Next step to read the first line.','Pehli line padhne ke liye Next step dabao.'):L(`After reading ${i} line(s), total is ${lines.slice(0,i).reduce((t,l)=>t+ +l.split(' ')[0],0)}.`,`${i} line(s) padhne ke baad, total ${lines.slice(0,i).reduce((t,l)=>t+ +l.split(' ')[0],0)} hai.`)}
  body('d-file').append(pic,row(btn(L('Next step','Agla step'),()=>{i=Math.min(i+1,lines.length);draw()}),btn(L('Restart','Shuru se'),()=>{i=0;draw()},'btn quiet')),m);onLang(draw)
})();
