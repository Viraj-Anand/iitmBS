(()=>{
  let t='GATTATA',kind='trie',lone=true;const m=say(),pic=svg(600,300,'Tree of all suffixes'),inp=el('input',{id:'sx-t',type:'text',value:t,maxlength:'9',size:'12',autocomplete:'off',spellcheck:'false'});
  function draw(){const s=t.toUpperCase().trim();if(!/^[A-Z]{1,9}$/.test(s)){pic.replaceChildren();m.textContent='Enter one to nine letters.';return}
    const TT=s+'$',W=sxSuffixes(TT,lone),tr=sxTrie(W),root=kind==='trie'?tr:sxPress(tr),L=[];const cw=kind==='trie'?46:15,gap=34;let y=0,maxX=0;
    const lay=(n,x)=>{n.x=x;const K=Object.entries(n.c).sort((a,b)=>sxCmp(a[0],b[0]));if(!K.length){n.y=y;y+=gap}K.forEach(([k,c])=>lay(c,x+(kind==='trie'?cw:Math.max(40,k.length*12+26))));if(K.length)n.y=K.reduce((s,[,c])=>s+c.y,0)/K.length;maxX=Math.max(maxX,x)};lay(root,16);
    const H=y+8,WW=maxX+50;pic.setAttribute('viewBox',`0 0 ${WW} ${H}`);pic.style.width=WW+'px';pic.style.maxWidth='none';pic.replaceChildren();const Y=v=>v+18;
    let deep=['',0];const walk=(n,d)=>{Object.entries(n.c).sort((a,b)=>sxCmp(a[0],b[0])).forEach(([k,c])=>{const x1=n.x,y1=Y(n.y),x2=c.x,y2=Y(c.y);pic.append(S('path',{d:`M${x1} ${y1}L${Math.min(x2,x1+16)} ${y2}H${x2}`,class:'ln'}));const lx=(Math.min(x2,x1+16)+x2)/2,w=k.length*9+4;pic.append(S('text',{x:lx+(kind==='trie'?2:0),y:y2-5,'text-anchor':'middle',style:`font:600 14px "Plex Mono",monospace;fill:var(${k==='$'?'--mut':'--b'})`},k));walk(c,d+k)});const kids=Object.keys(n.c).length;if(kids>1&&d.length>deep[1])deep=[d,d.length];
      if(!kids){pic.append(S('circle',{cx:n.x+11,cy:Y(n.y),r:11,class:'f-o'}),S('text',{x:n.x+11,y:Y(n.y)+5,'text-anchor':'middle',style:'font:600 13px "Plex Mono",monospace;fill:var(--bg)'},String(lone?n.leaf:n.leaf)))}else pic.append(S('circle',{cx:n.x,cy:Y(n.y),r:4,style:'fill:var(--ink)'}))};walk(root,'');
    const e=sxEdges(root);m.textContent=`${kind==='trie'?'Suffix trie':'Suffix tree'} of ${TT}: ${e} edges, ${e+1} nodes, ${W.length} leaves. ${deep[1]?`Longest repeat: ${deep[0]}, the deepest node with a fork.`:'No repeat: only the root has a fork.'} The numbers in the leaves say where the suffix begins, counted from 0.`}
  inp.addEventListener('input',()=>{t=inp.value;draw()});body('d-tree').append(el('p',{class:'ans'},el('label',{for:'sx-t',text:'Text'}),inp),row(choice('Picture',[['Suffix trie','trie'],['Suffix tree','tree']],kind,v=>{kind=v;draw()}),choice('Branch of the lone $',[['With the lone $',true],['Without',false]],lone,v=>{lone=v;draw()})),el('div',{class:'scroll'},pic),m);draw();
})();
(()=>{
  const T='GATTACAGATTAGACAT$',SA=sxArray(T);
  let p='ATTA',lo,hi,comparisons,first,fin;
  const m=say(),A=el('div',{style:'font:400 14.5px/1.55 "Plex Mono",monospace;margin:10px 0 0;overflow-x:auto'}),inp=el('input',{id:'sx-p',type:'text',value:p,maxlength:'8',size:'10',autocomplete:'off',spellcheck:'false'});
  const pre=i=>T.slice(SA[i],SA[i]+p.length);
  function draw(message){
    const mid=(lo+hi)>>1;
    A.replaceChildren(...SA.map((offset,i)=>{
      const hit=fin&&first>=0&&i>=first&&i<lo;
      const active=!fin&&i>=lo&&i<hi;
      const style=hit?'background:var(--gt);font-weight:600':active&&i===mid?'background:var(--ot);font-weight:600':active?'background:var(--bt)':'color:var(--mut)';
      return el('div',{style:'padding:0 8px;white-space:pre;'+style,text:String(offset).padStart(2)+'  '+T.slice(offset)});
    }));
    m.textContent=message;
    nx.disabled=fin;
  }
  function start(){
    p=inp.value.toUpperCase().trim();
    lo=0;hi=SA.length;comparisons=0;first=-1;
    fin=!/^[ACGT]+$/.test(p);
    draw(fin?'Enter a pattern with the letters A, C, G and T.':'First search: where does the block of hits begin? The orange row is compared next.');
  }
  const nx=btn('Compare with the middle',()=>{
    const mid=(lo+hi)>>1;
    const cmp=sxCmp(pre(mid),p);
    const findingStart=first<0;
    comparisons++;
    if(cmp<0||(!findingStart&&cmp===0))lo=mid+1;
    else hi=mid;
    if(lo<hi){
      draw((findingStart?'Looking for the first hit. ':'Looking for the end of the hits. ')+(hi-lo)+' suffixes are left.');
      return;
    }
    if(findingStart&&lo<SA.length){
      first=lo;
      hi=SA.length;
      draw('The hits can only begin in row '+first+'. Second search: where do they end?');
      return;
    }
    fin=true;
    const matches=first<0?[]:SA.slice(first,lo);
    draw(matches.length
      ? 'After '+comparisons+' comparisons, '+p+' stands at the places '+matches.join(', ')+'.'
      : 'After '+comparisons+' comparisons, '+p+' does not occur.');
  });
  inp.addEventListener('input',start);body('d-bin').append(el('p',{class:'lab',text:'Text: '+T}),el('p',{class:'ans'},el('label',{for:'sx-p',text:'Pattern'}),inp),A,m,row(nx,btn('Start again',start,'btn quiet')));start();
})();
