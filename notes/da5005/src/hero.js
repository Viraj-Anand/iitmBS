/* top of the page: walk through the stages of one job of this course */
(()=>{const box=$('#net2');if(!box)return;
  const J=[["Analyse", "Vishleshan", [["Split the text into tokens", "Text ko tokens mein todo"], ["Find the parts of each word", "Har shabd ke hisse"], ["Tag parts of speech", "POS tag lagao"], ["Draw who depends on whom", "Kaun kis par nirbhar"]]], ["Model", "Model", [["Turn words into vectors", "Shabdon ko vector banao"], ["Let words attend to each other", "Shabd ek doosre par dhyaan dein"], ["Predict the next word", "Agla shabd predict karo"], ["Choose how to decode", "Decode ka tareeka chuno"]]], ["Deploy", "Upyog", [["Retrieve useful passages", "Kaam ke passage lao"], ["Answer using them", "Unse jawab do"], ["Explain the answer", "Jawab samjhao"], ["Check for bias", "Bias jaancho"]]]];
  let k=0,i=0;const list=el('ol'),m=say(),ctl=el('div',{class:'dctl'});
  function draw(){const s=J[k][2];list.replaceChildren(...s.map((x,n)=>el('li',{style:n<=i?'font-weight:600':'opacity:.4',text:L(x[0],x[1])})));
    m.textContent=L(`Stage ${i+1} of ${s.length}.`,`Stage ${i+1}, kul ${s.length}.`);
    ctl.replaceChildren(el('div',{class:'seg',role:'group','aria-label':'Example'},...J.map((x,n)=>{const b=btn(L(x[0],x[1]),()=>{k=n;i=0;draw()},'');b.setAttribute('aria-pressed',n===k);return b})),btn(L('Next stage','Agla stage'),()=>{i=(i+1)%s.length;draw()}))}
  box.append(ctl,list,m);onLang(draw)})();
