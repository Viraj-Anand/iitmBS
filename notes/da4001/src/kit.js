/* small builders for the demos of this course */
const fx=(x,d=2)=>Number.isFinite(x)?neg(x,d):'-';
function table(head,rows){return el('div',{class:'scroll'},el('table',{style:'min-width:0'},...(head?[el('thead',{},el('tr',{},...head.map(h=>el('th',{text:h}))))]:[]),el('tbody',{},...rows.map(r=>el('tr',{},...r.map(c=>el('td',{text:String(c)})))))))}
/* sliders in, table and one sentence out: vars=[[label,min,max,step,start,digits]], f(values) gives {head,rows,note} */
function calc(id,vars,f){const v=vars.map(x=>x[4]),box=el('div'),m=say();
  const draw=()=>{const o=f(v);box.replaceChildren(...(o.rows?[table(o.head,o.rows)]:[]),...(o.pre?[el('pre',{text:o.pre})]:[]));m.textContent=o.note||''};
  body(id).append(...vars.map((x,i)=>slider(x[0],x[1],x[2],x[3],v[i],z=>fx(z,x[5]||0),z=>{v[i]=z;draw()})),box,m);onLang(draw)}
/* buttons choose a case: opts=[[name,value]], f(value) gives the same object as above */
function pickshow(id,opts,f){let v=opts[0][1];const box=el('div'),m=say();
  const draw=()=>{const o=f(v);box.replaceChildren(...(o.pre?[el('pre',{text:o.pre})]:[]),...(o.rows?[table(o.head,o.rows)]:[]));m.textContent=o.note||''};
  body(id).append(row(choice(id,opts,v,x=>{v=x;draw()})),box,m);onLang(draw)}
/* one step after another: steps=[[titleEn,titleHi,textEn,textHi,code]] */
function walk(id,steps){let i=0;const box=el('div');
  const draw=()=>{const s=steps[i];box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${steps.length}: ${L(s[0],s[1])}`}),...(s[4]?[el('pre',{text:s[4]})]:[]),el('p',{text:L(s[2],s[3])}))};
  const prev=btn('←',()=>{i=(i+steps.length-1)%steps.length;draw()},'btn quiet'),next=btn('→',()=>{i=(i+1)%steps.length;draw()});prev.setAttribute('aria-label','Previous step');next.setAttribute('aria-label','Next step');
  body(id).append(box,row(prev,next));onLang(draw)}
