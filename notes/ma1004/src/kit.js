/* helpers for the demos: a small plot, a table, number formats and the distributions of this course */
function plot(W,H,label,x0,x1,y0,y1,pad=30){
  const p=svg(W,H,label);p.style.cssText=`display:block;width:100%;max-width:${W+60}px;margin:12px auto 0`;
  const X=x=>pad+(x-x0)/(x1-x0)*(W-pad-10),Y=y=>H-pad-(y-y0)/(y1-y0)*(H-pad-10);
  p.append(S('path',{d:`M${X(x0)} ${Y(y0)}H${X(x1)}`,style:'stroke:var(--rule);stroke-width:1.5;fill:none'}));
  const path=(f,style,a=x0,b=x1)=>{let d='';for(let i=0;i<=200;i++){const x=a+(b-a)*i/200;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(Math.min(f(x),y1)).toFixed(1)}return S('path',{d,style:style||'fill:none;stroke:var(--a);stroke-width:2.5'})};
  const area=(f,a,b,c='var(--a)')=>{if(!(b>a))return S('g');const q=path(f,`fill:${c};opacity:.28`,a,b);q.setAttribute('d',q.getAttribute('d')+`L${X(b)} ${Y(y0)}L${X(a)} ${Y(y0)}Z`);return q};
  const txt=(x,y,t,a='middle')=>S('text',{x:X(x),y:Y(y),'text-anchor':a,style:'font:12px "Plex Sans",sans-serif;fill:var(--mut)'},t);
  const ticks=(n=5)=>{for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;p.append(S('text',{x:X(x),y:H-pad+16,'text-anchor':'middle',style:'font:11px sans-serif;fill:var(--mut)'},nf(x,1)))}};
  return{p,X,Y,path,area,txt,ticks};
}
/* bar chart from labels and numbers */
function bars(labels,values,title,fmt=v=>nf(v),H=190){const W=440,p=svg(W,H,title),top=Math.max(...values,1e-9),w=W/values.length;p.style.cssText='display:block;width:100%;max-width:520px;margin:12px auto 0';
  values.forEach((v,i)=>{const h=(H-44)*v/top,x=i*w+w*.12;p.append(S('rect',{x,y:H-24-h,width:w*.76,height:h,style:'fill:var(--a)'}),S('text',{x:x+w*.38,y:H-8,'text-anchor':'middle',style:'font:11px sans-serif;fill:var(--mut)'},String(labels[i])),S('text',{x:x+w*.38,y:H-28-h,'text-anchor':'middle',style:'font:10px sans-serif;fill:var(--ink)'},fmt(v)))});return p}
/* a small table made of text cells */
const tab=(head,rows)=>el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...head.map(x=>el('th',{text:String(x)})))),el('tbody',{},...rows.map(r=>el('tr',{},...r.map(c=>el('td',{text:String(c)})))))));
/* number without useless zeros */
const nf=(x,d=2)=>{const s=neg(x,d);return s.includes('.')?s.replace(/0+$/,'').replace(/\.$/,''):s};
const sum=a=>a.reduce((t,x)=>t+x,0),mean=a=>sum(a)/a.length;
/* standard normal density and CDF, log gamma, and the densities built from it */
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const Phi=z=>{const t=1/(1+.2316419*Math.abs(z)),q=phi(z)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>0?1-q:q};
const lg=x=>{if(x<.5)return Math.log(Math.PI/Math.sin(Math.PI*x))-lg(1-x);x-=1;let a=.99999999999980993;const c=[676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];c.forEach((v,i)=>a+=v/(x+i+1));const t=x+7.5;return .5*Math.log(2*Math.PI)+(x+.5)*Math.log(t)-t+Math.log(a)};
const betaPdf=(x,a,b)=>x<=0||x>=1?0:Math.exp(lg(a+b)-lg(a)-lg(b)+(a-1)*Math.log(x)+(b-1)*Math.log(1-x));
const gamPdf=(x,a,b)=>x<=0?0:Math.exp(a*Math.log(b)-lg(a)+(a-1)*Math.log(x)-b*x);
const tPdf=(x,v)=>Math.exp(lg((v+1)/2)-lg(v/2)-(v+1)/2*Math.log(1+x*x/v))/Math.sqrt(v*Math.PI);
const choose=(n,k)=>Math.round(Math.exp(lg(n+1)-lg(k+1)-lg(n-k+1)));
/* one statement after another, sorted into a few boxes, with the reason: [English, Hinglish, box, why, kyun] */
function sorter(id,boxes,items){let i=0,right=0;const box=body(id);
  const draw=()=>{const it=items[i],m=say();
    if(!it){box.replaceChildren(el('p',{text:L(`You sorted ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)}),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group','aria-label':L('Answers','Jawab')},...boxes.map(([en,hi],k)=>btn(L(en,hi||en),()=>{const ok=k===it[2];if(first&&ok)right++;first=false;m.textContent=ok?L('Right. '+it[3],'Sahi. '+it[4]):L('Not this one. Think again.','Ye nahi. Ek baar phir socho.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:L(it[0],it[1])}),r,m,row(nx))};
  onLang(draw)}
