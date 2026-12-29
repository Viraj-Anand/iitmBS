/* top of the page: build a pipeline one stage at a time and watch the text change */
(()=>{const box=$('#hero');if(!box)return;
  const log=['ravi bash','asha zsh','meena bash','john sh','kiran bash','lata zsh'];
  const stages=[['cut -d" " -f2',x=>x.map(l=>l.split(' ')[1])],['sort',x=>[...x].sort()],['uniq -c',x=>x.reduce((a,l)=>{const z=a.at(-1);if(z&&z[1]===l)z[0]++;else a.push([1,l]);return a},[]).map(z=>z[0]+' '+z[1])],['sort -rn',x=>[...x].sort((a,b)=>parseFloat(b)-parseFloat(a))]];
  let k=0;const out=el('div');
  function draw(){const data=stages.slice(0,k).reduce((d,s)=>s[1](d),log);
    out.replaceChildren(el('pre',{},el('code',{text:['cat users.txt',...stages.slice(0,k).map(s=>s[0])].join(' | ')+'\n\n'+data.join('\n')})),row(btn(L('Add a stage','Ek stage jodo'),()=>{k=Math.min(4,k+1);draw()}),btn(L('Remove one','Ek hatao'),()=>{k=Math.max(0,k-1);draw()},'btn quiet')),el('p',{class:'say',text:L(`${k} of 4 stages. Each command reads what the one before it wrote.`,`4 mein se ${k} stages. Har command pichhle wale ka output padhti hai.`)}))}
  box.append(out);onLang(draw)})();
