/* helpers for the demos of the deep learning notes: the sigmoid and a small plot */
const sg=z=>1/(1+Math.exp(-z));
function plot(W,H,label,x0,x1,y0,y1,pad=30){
  const p=svg(W,H,label);p.style.cssText=`display:block;width:100%;max-width:${W+60}px;margin:12px auto 0`;
  const X=x=>pad+(x-x0)/(x1-x0)*(W-pad-10),Y=y=>H-pad-(y-y0)/(y1-y0)*(H-pad-10);
  p.append(S('path',{d:`M${X(x0)} ${Y(y0)}H${X(x1)}M${X(x0)} ${Y(y0)}V${Y(y1)}`,style:'stroke:var(--rule);stroke-width:1.5;fill:none'}));
  const path=(f,steps,style)=>{let d='';for(let i=0;i<=steps;i++){const x=x0+(x1-x0)*i/steps;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}return S('path',{d,style})};
  const txt=(x,y,t,a='middle')=>S('text',{x,y,'text-anchor':a,style:'font:12px "Plex Sans",sans-serif;fill:var(--mut)'},t);
  return{p,X,Y,path,txt};
}
/* one statement after another, sorted into a few boxes, with the reason: [English, Hinglish, box, why, kyun] */
function sorter(id,boxes,items){let i=0,right=0;const box=body(id);
  const draw=()=>{const it=items[i],m=say();
    if(!it){box.replaceChildren(el('p',{text:L(`You sorted ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)}),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group','aria-label':L('Answers','Jawab')},...boxes.map(([en,hi],k)=>btn(L(en,hi||en),()=>{const ok=k===it[2];if(first&&ok)right++;first=false;m.textContent=ok?L('Right. '+it[3],'Sahi. '+it[4]):L('Not this one. Think again.','Ye nahi. Ek baar phir socho.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:L(it[0],it[1])}),r,m,row(nx))};
  onLang(draw)}
/* a small table made of text cells */
const tab=(head,rows)=>el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...head.map(x=>el('th',{text:x})))),el('tbody',{},...rows.map(r=>el('tr',{},...r.map(c=>el('td',{text:String(c)})))))));
/* number without useless zeros */
const nf=(x,d=2)=>neg(x,d).replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');
/* draw y=f(x); points where f is undefined or far outside are left out */
function curve(g,f,x0,x1,y0,y1,style){let d='',up=true;for(let i=0;i<=400;i++){const x=x0+(x1-x0)*i/400,y=f(x);if(!Number.isFinite(y)||y<y0||y>y1){up=true;continue}d+=(up?'M':'L')+g.X(x).toFixed(1)+' '+g.Y(y).toFixed(1);up=false}return S('path',{d,style})}
const INK='fill:none;stroke:var(--a);stroke-width:2.5',INK2='fill:none;stroke:var(--o);stroke-width:2.5';
function axes(label,x0,x1,y0,y1,W=420,H=300){const p=svg(W,H,label);p.style.cssText=`display:block;width:100%;max-width:${W+80}px;margin:12px auto 0`;const X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;
  for(let v=Math.ceil(x0);v<=x1;v++)p.append(S('path',{d:`M${X(v)} 0V${H}`,style:'stroke:var(--rule);stroke-width:'+(v===0?2.2:.5)}));
  const st=Math.max(1,Math.round((y1-y0)/10));for(let v=Math.ceil(y0/st)*st;v<=y1;v+=st)p.append(S('path',{d:`M0 ${Y(v)}H${W}`,style:'stroke:var(--rule);stroke-width:'+(v===0?2.2:.5)}));
  const dot=(x,y,style='fill:var(--o)')=>S('circle',{cx:X(x),cy:Y(y),r:5,style});
  const txt=(x,y,t)=>S('text',{x:X(x)+6,y:Y(y)-6,style:'font:12px "Plex Sans",sans-serif;fill:var(--ink)'},t);
  return{p,X,Y,dot,txt}}
/* bar chart from labels and numbers */
function bars(labels,values,title,fmt=v=>nf(v),H=200){const W=440,p=svg(W,H,title),top=Math.max(...values,1e-9),w=W/values.length;p.style.cssText='display:block;width:100%;max-width:520px;margin:12px auto 0';
  values.forEach((v,i)=>{const h=(H-44)*v/top,x=i*w+w*.12;p.append(S('rect',{x,y:H-24-h,width:w*.76,height:h,style:'fill:var(--a)'}),S('text',{x:x+w*.38,y:H-8,'text-anchor':'middle',style:'font:11px sans-serif;fill:var(--mut)'},String(labels[i])),S('text',{x:x+w*.38,y:H-28-h,'text-anchor':'middle',style:'font:11px sans-serif;fill:var(--ink)'},fmt(v)))});return p}
const sum=a=>a.reduce((t,x)=>t+x,0),mean=a=>sum(a)/a.length,median=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
const fact=n=>n<2?1:n*fact(n-1),nCr=(n,r)=>Math.round(fact(n)/fact(r)/fact(n-r));
