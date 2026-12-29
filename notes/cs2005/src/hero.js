/* top of the page: one call, and which method really runs */
(()=>{const box=$('#hero');if(!box)return;
  const says={Animal:'...',Dog:'Woof',Puppy:'Yip'},up={Puppy:'Dog',Dog:'Animal'},isA=(c,d)=>{while(c){if(c===d)return true;c=up[c]}return false};
  let d='Animal',o='Dog';const out=el('div');
  function draw(){const ok=isA(o,d),names=Object.keys(says).map(n=>[n,n]);
    out.replaceChildren(el('p',{class:'lab',text:L('Type of the variable','Variable ka type')}),row(choice('declared',names,d,v=>{d=v;draw()})),
      el('p',{class:'lab',text:L('Class of the object','Object ki class')}),row(choice('object',names,o,v=>{o=v;draw()})),
      el('pre',{},el('code',{text:`${d} pet = new ${o}();\npet.speak();`})),
      el('p',{class:'say',text:ok?L(`Prints ${says[o]}  The object decides, not the variable.`,`${says[o]} print hoga. Faisla object karta hai, variable nahi.`):L(`Does not compile: a ${o} is not a ${d}.`,`Compile nahi hoga: ${o}, ${d} nahi hai.`)}))}
  box.append(out);onLang(draw)})();
