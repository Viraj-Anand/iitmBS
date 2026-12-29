(()=>{const MAX=199,start=53,reqs=[98,183,37,122,14,124,65,67];
  const diskFCFS=(s,rs)=>{let t=s,total=0;rs.forEach(r=>{total+=Math.abs(r-t);t=r});return total};
  const diskSSTF=(s,rs)=>{let t=s,total=0,left=rs.slice();while(left.length){let bi=0;left.forEach((r,i)=>{if(Math.abs(r-t)<Math.abs(left[bi]-t))bi=i});total+=Math.abs(left[bi]-t);t=left[bi];left.splice(bi,1)}return total};
  const diskSCAN=(s,rs,max)=>{const up=rs.filter(r=>r>=s).sort((a,b)=>a-b),down=rs.filter(r=>r<s).sort((a,b)=>b-a);let total=0,t=s;up.forEach(r=>{total+=Math.abs(r-t);t=r});if(down.length){total+=Math.abs(max-t);t=max;down.forEach(r=>{total+=Math.abs(r-t);t=r})}return total};
  const ALG=[['FCFS',diskFCFS(start,reqs)],['SSTF',diskSSTF(start,reqs)],['SCAN (towards the high end)',diskSCAN(start,reqs,MAX)]];
  const BOX=body('d-disk');
  BOX.append(el('p',{text:L(`Head starts at track ${start}. Pending requests: ${reqs.join(', ')} (tracks 0 to ${MAX}).`,`Head track ${start} par hai. Pending requests: ${reqs.join(', ')} (tracks 0 se ${MAX}).`)}),
   el('table',{class:'nums'},el('tbody',{},...ALG.map(([n,v])=>el('tr',{},el('td',{text:n}),el('td',{text:v+' tracks'}))))),
   el('p',{class:'say',text:L('SSTF usually wins on this one list, but it can starve a far request if near ones keep arriving; SCAN and C-SCAN give every track a more predictable wait.','SSTF is ek list par aksar jeetta hai, par door wali request ko rok sakta hai agar paas wali aati rahein; SCAN aur C-SCAN har track ko zyada predictable wait dete hain.')}));
})();
(()=>{const BOX=body('d-path');let parts=[];const inp=el('input',{type:'text',size:16,placeholder:'cd name, or mkdir name'}),out=el('p',{class:'lab'}),m=say();
  const draw=()=>{out.textContent='/'+parts.join('/')};
  inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const t=inp.value.trim(),cd=t.match(/^cd\s+(\S+)/),mk=t.match(/^mkdir\s+(\S+)/);
    if(cd){if(cd[1]==='..')parts.pop();else parts.push(cd[1]);m.textContent=L(`Now in /${parts.join('/')}`,`Ab /${parts.join('/')} mein`)}
    else if(mk)m.textContent=L(`Created /${[...parts,mk[1]].join('/')}`,`/${[...parts,mk[1]].join('/')} banaya`);
    else m.textContent=L('Try: cd name, cd .., or mkdir name','Try karo: cd name, cd .., ya mkdir name');
    inp.value='';draw()});
  BOX.append(row(el('span',{text:'$'}),inp),out,m);draw();onLang(draw);
})();
