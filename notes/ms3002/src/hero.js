/* top of the page: the brand funnel */
(()=>{const box=$('#hero');if(!box)return;const v={a:80,t:60,c:40},out=el('div'),m=say(),ctl=el('div');
  const bar=(name,pc,col)=>el('div',{style:'margin:8px 0'},el('div',{text:name+': '+pc.toFixed(0)+'%'}),el('div',{style:`height:22px;border-radius:6px;background:var(${col});width:${Math.max(1,pc)}%`}));
  const draw=()=>{const a=v.a,t=a*v.t/100,c=t*v.c/100;out.replaceChildren(bar(L('Aware','Jaante hain'),a,'--b'),bar(L('Tried','Try kiya'),t,'--a'),bar(L('Use now','Abhi use karte hain'),c,'--o'));
    m.textContent=L(`Trial to awareness = ${(t/a).toFixed(2)}, adoption = ${(c/t||0).toFixed(2)}, lapsing = ${(1-(c/t||0)).toFixed(2)}.`,`Trial to awareness = ${(t/a).toFixed(2)}, adoption = ${(c/t||0).toFixed(2)}, lapsing = ${(1-(c/t||0)).toFixed(2)}.`)};
  onLang(()=>{ctl.replaceChildren(slider(L('Aware %','Aware %'),10,100,5,v.a,String,x=>{v.a=x;draw()}),slider(L('% of aware who tried','Aware mein se try %'),5,100,5,v.t,String,x=>{v.t=x;draw()}),slider(L('% of triers who stayed','Triers mein se ruke %'),5,100,5,v.c,String,x=>{v.c=x;draw()}));draw()});box.append(out,ctl,m)})();
