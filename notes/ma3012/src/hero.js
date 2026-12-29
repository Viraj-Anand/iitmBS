/* top of the page: walk through the stages of one job of this course */
(()=>{const box=$('#net2');if(!box)return;
  const J=[["Fit", "Fit karo", [["Plot the data", "Data plot karo"], ["Choose a model", "Model chuno"], ["Estimate coefficients", "Coefficients estimate karo"], ["Check the fit", "Fit jaancho"]]], ["Test", "Test karo", [["State the hypothesis", "Hypothesis likho"], ["Pick the statistic", "Statistic chuno"], ["Find the p-value", "P-value dhoondo"], ["Decide", "Faisla karo"]]], ["Compare", "Compare karo", [["List candidate models", "Candidate models likho"], ["Check AIC or BIC", "AIC ya BIC dekho"], ["Check residuals", "Residuals jaancho"], ["Pick the model", "Model chuno"]]]];
  let k=0,i=0;const list=el('ol'),m=say(),ctl=el('div',{class:'dctl'});
  function draw(){const s=J[k][2];list.replaceChildren(...s.map((x,n)=>el('li',{style:n<=i?'font-weight:600':'opacity:.4',text:L(x[0],x[1])})));
    m.textContent=L(`Stage ${i+1} of ${s.length}.`,`Stage ${i+1}, kul ${s.length}.`);
    ctl.replaceChildren(el('div',{class:'seg',role:'group','aria-label':'Example'},...J.map((x,n)=>{const b=btn(L(x[0],x[1]),()=>{k=n;i=0;draw()},'');b.setAttribute('aria-pressed',n===k);return b})),btn(L('Next stage','Agla stage'),()=>{i=(i+1)%s.length;draw()}))}
  box.append(ctl,list,m);onLang(draw)})();
