/* top of the page: walk through the stages of one job of this course */
(()=>{const box=$('#net2');if(!box)return;
  const J=[["Sample", "Sample karo", [["Start from uniform(0,1)", "Uniform(0,1) se shuru"], ["Transform or test", "Transform ya test karo"], ["Keep or reject", "Rakho ya reject karo"], ["Collect a draw", "Ek draw jama karo"]]], ["Estimate", "Estimate karo", [["Write the likelihood", "Likelihood likho"], ["Take its log", "Uska log lo"], ["Optimise", "Optimise karo"], ["Check convergence", "Convergence jaancho"]]], ["Validate", "Validate karo", [["Split the data", "Data split karo"], ["Fit on part of it", "Hisse par fit karo"], ["Test on the rest", "Baaki par test karo"], ["Compare models", "Models compare karo"]]]];
  let k=0,i=0;const list=el('ol'),m=say(),ctl=el('div',{class:'dctl'});
  function draw(){const s=J[k][2];list.replaceChildren(...s.map((x,n)=>el('li',{style:n<=i?'font-weight:600':'opacity:.4',text:L(x[0],x[1])})));
    m.textContent=L(`Stage ${i+1} of ${s.length}.`,`Stage ${i+1}, kul ${s.length}.`);
    ctl.replaceChildren(el('div',{class:'seg',role:'group','aria-label':'Example'},...J.map((x,n)=>{const b=btn(L(x[0],x[1]),()=>{k=n;i=0;draw()},'');b.setAttribute('aria-pressed',n===k);return b})),btn(L('Next stage','Agla stage'),()=>{i=(i+1)%s.length;draw()}))}
  box.append(ctl,list,m);onLang(draw)})();
