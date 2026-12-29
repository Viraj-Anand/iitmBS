/* shared demo helpers of these notes */
const f2=(x,d=2)=>Number.isFinite(x)?neg(+x,d).replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,''):'-';
/* one statement after another, sorted into a few boxes, with the reason. boxes: [English, Hinglish]; items: [English, Hinglish, box, why, kyun] */
function sorter(id,boxes,items){let i=0,right=0;const box=body(id);
  const draw=()=>{const it=items[i],m=say();
    if(!it){box.replaceChildren(el('p',{text:L(`You sorted ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)}),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group','aria-label':L('Answers','Jawab')},...boxes.map(([en,hi],k)=>btn(L(en,hi||en),()=>{const ok=k===it[2];if(first&&ok)right++;first=false;m.textContent=ok?L('Right. '+it[3],'Sahi. '+it[4]):L('Not this one. Think again.','Ye nahi. Ek baar phir socho.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:L(it[0],it[1])}),r,m,row(nx))};
  onLang(draw)}
const table=(head,rows)=>el('div',{class:'scroll'},el('table',{style:'min-width:0'},
  ...(head?[el('thead',{},el('tr',{},...head.map(h=>el('th',{text:h}))))]:[]),
  el('tbody',{},...rows.map(r=>el('tr',{},...r.map(c=>el('td',{text:String(c)})))))));
/* sliders that drive a small table. fields: [key, English, Hinglish, min, max, step, start]. make(v) gives {head?, rows, say:[en,hi], node?} */
function calc(id,fields,make){const box=body(id),v={},out=el('div'),m=say(),ctl=el('div');fields.forEach(f=>v[f[0]]=f[6]);
  const draw=()=>{const r=make(v);out.replaceChildren(...(r.node?[r.node]:[]),...(r.rows?[table(r.head&&r.head.map(h=>Array.isArray(h)?L(...h):h),r.rows.map(w=>w.map(c=>Array.isArray(c)?L(...c):c)))]:[]));m.textContent=r.say?L(...r.say):''};
  const build=()=>{ctl.replaceChildren(...fields.map(([k,en,hi,a,b,s])=>slider(L(en,hi),a,b,s,v[k],x=>f2(x,s<1?(String(s).split('.')[1]||'').length:0),x=>{v[k]=x;draw()})));draw()};
  box.append(ctl,out,m);onLang(build)}
/* a small line plot */
function plot(W,H,label,x0,x1,y0,y1,pad=34){
  const p=svg(W,H,label);p.style.cssText=`display:block;width:100%;max-width:${W+60}px;margin:12px auto 0`;
  const X=x=>pad+(x-x0)/(x1-x0)*(W-pad-10),Y=y=>H-pad-(y-y0)/(y1-y0)*(H-pad-10);
  p.append(S('path',{d:`M${X(x0)} ${Y(y0)}H${X(x1)}M${X(x0)} ${Y(y0)}V${Y(y1)}`,style:'stroke:var(--rule);stroke-width:1.5;fill:none'}));
  const line=(pts,color='--a',dash)=>p.append(S('path',{d:pts.map(([x,y],i)=>(i?'L':'M')+X(x).toFixed(1)+' '+Y(Math.max(y0,Math.min(y1,y))).toFixed(1)).join(''),style:`stroke:var(${color});stroke-width:2.2;fill:none${dash?';stroke-dasharray:5 4':''}`}));
  const curve=(f,color,dash,n=80)=>line(Array.from({length:n+1},(_,i)=>{const x=x0+(x1-x0)*i/n;return[x,f(x)]}),color,dash);
  const dot=(x,y,color='--a')=>p.append(S('circle',{cx:X(x),cy:Y(y),r:5,style:`fill:var(${color})`}));
  const txt=(x,y,t,a='middle')=>p.append(S('text',{x:X(x),y:Y(y),'text-anchor':a,style:'font:12px "Plex Sans",sans-serif;fill:var(--mut)'},t));
  return{p,X,Y,line,curve,dot,txt};
}
