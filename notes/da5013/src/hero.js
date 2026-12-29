/* top of the page: walk through the stages of one job of this course */
(()=>{const box=$('#net2');if(!box)return;
  const J=[["Text", "Text", [["Load a dataset", "Dataset load karo"], ["Tokenise it", "Tokenise karo"], ["Fine tune a model", "Model fine tune karo"], ["Evaluate", "Evaluate karo"]]], ["Speech", "Speech", [["Read the waveform at a sample rate", "Sample rate par waveform padho"], ["Make features", "Features banao"], ["Run an encoder", "Encoder chalao"], ["Decode labels or text", "Labels ya text nikaalo"]]], ["Vision", "Vision", [["Augment images", "Images augment karo"], ["Extract features with a CNN or ViT", "CNN ya ViT se features"], ["Attach the task head", "Task head lagao"], ["Score with the right metric", "Sahi metric se naapo"]]]];
  let k=0,i=0;const list=el('ol'),m=say(),ctl=el('div',{class:'dctl'});
  function draw(){const s=J[k][2];list.replaceChildren(...s.map((x,n)=>el('li',{style:n<=i?'font-weight:600':'opacity:.4',text:L(x[0],x[1])})));
    m.textContent=L(`Stage ${i+1} of ${s.length}.`,`Stage ${i+1}, kul ${s.length}.`);
    ctl.replaceChildren(el('div',{class:'seg',role:'group','aria-label':'Example'},...J.map((x,n)=>{const b=btn(L(x[0],x[1]),()=>{k=n;i=0;draw()},'');b.setAttribute('aria-pressed',n===k);return b})),btn(L('Next stage','Agla stage'),()=>{i=(i+1)%s.length;draw()}))}
  box.append(ctl,list,m);onLang(draw)})();
