/* top of the page: walk through the stages of one job of this course */
(()=>{const box=$('#net2');if(!box)return;
  const J=[["Direct", "Seedha", [["State what is given", "Jo diya hai likho"], ["Use definitions", "Definitions lagao"], ["Chain the steps", "Steps jodo"], ["Reach the claim", "Claim tak pahuncho"]]], ["Contradiction", "Contradiction", [["Suppose the claim is false", "Claim jhootha maano"], ["Follow the consequences", "Nateeje nikaalo"], ["Hit an impossibility", "Namumkin baat milti hai"], ["So the claim is true", "To claim sach"]]], ["Induction", "Induction", [["Check the first case", "Pehla case jaancho"], ["Assume it for k", "k ke liye maano"], ["Prove it for k plus 1", "k plus 1 ke liye saabit"], ["It holds for all", "Sabke liye sach"]]]];
  let k=0,i=0;const list=el('ol'),m=say(),ctl=el('div',{class:'dctl'});
  function draw(){const s=J[k][2];list.replaceChildren(...s.map((x,n)=>el('li',{style:n<=i?'font-weight:600':'opacity:.4',text:L(x[0],x[1])})));
    m.textContent=L(`Stage ${i+1} of ${s.length}.`,`Stage ${i+1}, kul ${s.length}.`);
    ctl.replaceChildren(el('div',{class:'seg',role:'group','aria-label':'Example'},...J.map((x,n)=>{const b=btn(L(x[0],x[1]),()=>{k=n;i=0;draw()},'');b.setAttribute('aria-pressed',n===k);return b})),btn(L('Next stage','Agla stage'),()=>{i=(i+1)%s.length;draw()}))}
  box.append(ctl,list,m);onLang(draw)})();
