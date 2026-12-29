/* top of the page: one request travels through the stages of an AI application */
(()=>{const box=$('#net2');if(!box)return;
  const J=[['Question about a policy','Policy par sawaal',[['Load the documents with Pandas or a loader','Pandas ya loader se documents load karo'],['Cut them into chunks and embed them','Chunks banao aur embed karo'],['Search the vector store for the closest chunks','Vector store mein sabse paas ke chunks dhoondo'],['Put the chunks into the prompt and ask the model','Chunks prompt mein daalo aur model se poochho']]],
    ['Photo from a camera','Camera ki photo',[['Read the image as an array of height, width, 3','Image ko height, width, 3 array ki tarah padho'],['Resize and normalise it','Resize aur normalise karo'],['Pass it through a pretrained CNN or ViT','Pretrained CNN ya ViT se guzaro'],['Turn the scores into a label','Scores ko label mein badlo']]],
    ['Sales table','Sales ki table',[['Clean and reshape the table','Table saaf karke reshape karo'],['Split into train and test','Train aur test mein baanto'],['Fit a pipeline and tune it','Pipeline fit karke tune karo'],['Explain the result on a dashboard','Result dashboard par samjhao']]]];
  let k=0,i=0;const list=el('ol'),m=say(),ctl=el('div',{class:'dctl'});
  function draw(){const s=J[k][2];list.replaceChildren(...s.map((x,n)=>el('li',{style:n<=i?'font-weight:600':'opacity:.4',text:L(x[0],x[1])})));
    m.textContent=L(`Stage ${i+1} of ${s.length}. Each stage is one lab skill of this course.`,`Stage ${i+1}, kul ${s.length}. Har stage is course ka ek lab skill hai.`);
    ctl.replaceChildren(el('div',{class:'seg',role:'group','aria-label':'Request'},...J.map((x,n)=>{const b=btn(L(x[0],x[1]),()=>{k=n;i=0;draw()},'');b.setAttribute('aria-pressed',n===k);return b})),btn(L('Next stage','Agla stage'),()=>{i=(i+1)%s.length;draw()}))}
  box.append(ctl,list,m);onLang(draw)})();
