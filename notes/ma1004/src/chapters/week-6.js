(()=>{
  let x=1;const pic=el('div'),m=say();
  function draw(){const g=plot(220,220,L('Triangle with a vertical slice','Triangle aur khadi slice'),0,3,0,3.1),o=plot(300,200,L('Conditional density of Y','Y ki conditional density'),0,3,0,2.2),h=1/(3-x);
    g.p.append(S('path',{d:`M${g.X(0)} ${g.Y(0)}L${g.X(3)} ${g.Y(0)}L${g.X(0)} ${g.Y(3)}Z`,style:'fill:var(--a);opacity:.2'}),S('path',{d:`M${g.X(x)} ${g.Y(0)}V${g.Y(3-x)}`,style:'stroke:var(--o);stroke-width:3'}));g.ticks(3);
    const f=y=>y<=3-x?h:0;o.p.append(o.area(f,0,3-x,'var(--o)'),o.path(f,null,0,3-x));o.ticks(3);pic.replaceChildren(g.p,o.p);
    m.textContent=L(`f_X(${nf(x)}) = 2(3 − x)/9 = ${nf(2*(3-x)/9,3)}. Given X = ${nf(x)}, Y is uniform on 0 to ${nf(3-x)} with height ${nf(h,3)}.`,`f_X(${nf(x)}) = 2(3 − x)/9 = ${nf(2*(3-x)/9,3)}. X = ${nf(x)} diya ho to Y uniform 0 se ${nf(3-x)}, oonchai ${nf(h,3)}.`)}
  body('d-slice').append(slider('x',0,2.5,.25,x,v=>nf(v),v=>{x=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let link=false,P=[];const N=6,pic=el('div'),m=say();
  const add=n=>{for(let i=0;i<n;i++){const x=Math.random();P.push([x,link?Math.min(.999,Math.max(0,x+.18*gauss())):Math.random()])}};
  function draw(){const c=Array.from({length:N},()=>Array(N).fill(0));P.forEach(([x,y])=>c[Math.floor(x*N)][Math.floor(y*N)]++);const top=Math.max(...c.flat(),1),g=svg(240,240,L('2D histogram','2D histogram'));g.style.cssText='display:block;width:100%;max-width:300px;margin:10px auto';
    c.forEach((col,i)=>col.forEach((v,j)=>g.append(S('rect',{x:i*40,y:(N-1-j)*40,width:39,height:39,style:`fill:var(--a);opacity:${(.06+.94*v/top).toFixed(2)}`}))));pic.replaceChildren(g);
    m.textContent=L(`${P.length} points. ${link?'Linked: the dark squares follow the diagonal.':'Independent: squares even out as points grow.'}`,`${P.length} points. ${link?'Linked: gehre square diagonal par.':'Independent: points badhne par square barabar hote hain.'}`)}
  const reset=()=>{P=[];add(100);draw()};
  body('d-cloud').append(row(choice('kind',[['Independent',false],['Linked',true]],false,v=>{link=v;reset()})),row(btn(L('Add 500 points','500 points jodo'),()=>{if(P.length<20000)add(500);draw()},'btn quiet')),pic,m);add(100);onLang(draw);
})();
