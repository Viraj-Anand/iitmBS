/* top of the page: walk through the stages of one job of this course */
(()=>{const box=$('#net2');if(!box)return;
  const J=[["Count", "Ginti", [["Name the objects", "Cheezein pehchano"], ["Order or not", "Kram hai ya nahi"], ["Apply a rule", "Niyam lagao"], ["Check small case", "Chhota case jaancho"]]], ["Prove", "Saabit", [["State the claim", "Claim likho"], ["Choose a method", "Tareeka chuno"], ["Chain the steps", "Steps jodo"], ["Conclude", "Nateeja likho"]]], ["Graph", "Graph", [["Draw vertices", "Vertices banao"], ["Join edges", "Edges jodo"], ["Read degrees", "Degrees padho"], ["Answer", "Jawab do"]]]];
  let k=0,i=0;const list=el('ol'),m=say(),ctl=el('div',{class:'dctl'});
  function draw(){const s=J[k][2];list.replaceChildren(...s.map((x,n)=>el('li',{style:n<=i?'font-weight:600':'opacity:.4',text:L(x[0],x[1])})));
    m.textContent=L(`Stage ${i+1} of ${s.length}.`,`Stage ${i+1}, kul ${s.length}.`);
    ctl.replaceChildren(el('div',{class:'seg',role:'group','aria-label':'Example'},...J.map((x,n)=>{const b=btn(L(x[0],x[1]),()=>{k=n;i=0;draw()},'');b.setAttribute('aria-pressed',n===k);return b})),btn(L('Next stage','Agla stage'),()=>{i=(i+1)%s.length;draw()}))}
  box.append(ctl,list,m);onLang(draw)})();
