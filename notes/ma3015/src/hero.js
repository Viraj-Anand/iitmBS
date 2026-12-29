/* top of the page: walk through the stages of one job of this course */
(()=>{const box=$('#net2');if(!box)return;
  const J=[["Fit", "Fit karo", [["Choose the model", "Model chuno"], ["Fit by least squares", "Least squares se fit karo"], ["Check assumptions", "Assumptions jaancho"], ["Transform if needed", "Zaroorat ho to transform karo"]]], ["Diagnose", "Diagnose karo", [["Plot residuals", "Residuals plot karo"], ["Check leverage", "Leverage jaancho"], ["Spot influence", "Influence pakdo"], ["Decide what to fix", "Kya theek karna tay karo"]]], ["Select", "Chuno", [["List candidate models", "Candidate models likho"], ["Test hypotheses", "Hypotheses test karo"], ["Compare AIC or BIC", "AIC ya BIC compare karo"], ["Pick the model", "Model chuno"]]]];
  let k=0,i=0;const list=el('ol'),m=say(),ctl=el('div',{class:'dctl'});
  function draw(){const s=J[k][2];list.replaceChildren(...s.map((x,n)=>el('li',{style:n<=i?'font-weight:600':'opacity:.4',text:L(x[0],x[1])})));
    m.textContent=L(`Stage ${i+1} of ${s.length}.`,`Stage ${i+1}, kul ${s.length}.`);
    ctl.replaceChildren(el('div',{class:'seg',role:'group','aria-label':'Example'},...J.map((x,n)=>{const b=btn(L(x[0],x[1]),()=>{k=n;i=0;draw()},'');b.setAttribute('aria-pressed',n===k);return b})),btn(L('Next stage','Agla stage'),()=>{i=(i+1)%s.length;draw()}))}
  box.append(ctl,list,m);onLang(draw)})();
