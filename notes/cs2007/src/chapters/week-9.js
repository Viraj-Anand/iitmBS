(()=>{const P=[[2,1,1],[1,3,1],[3,3,1],[-1,-2,-1],[-3,-1,-1],[1,-2,-1]],box=el("div"),m=say();let w,n,last;
 const reset=()=>{w=[0,0];n=0;last=null;draw()},pred=p=>w[0]*p[0]+w[1]*p[1]>=0?1:-1;
 const step=()=>{const p=P.find(p=>pred(p)!==p[2]);if(p){w=[w[0]+p[0]*p[2],w[1]+p[1]*p[2]];n++;last=p}draw()};
 function draw(){const bad=P.filter(p=>pred(p)!==p[2]).length,lines=w[0]||w[1]?[[-w[1]*5,w[0]*5,w[1]*5,-w[0]*5,"--mut"]]:[];
  box.replaceChildren(plot({x:[-4,4],y:[-3.5,3.5],lines,dots:P.map(p=>[p[0],p[1],p[2]>0?"--a":"--o"])}),kitTable([L("mistakes","galtiyan"),"w",L("last update","pichhla update")],[[n,`(${w[0]}, ${w[1]})`,last?`(${last[0]}, ${last[1]}) × ${last[2]}`:"-"]]));
  m.textContent=bad?L(`${bad} points are still wrong.`,`${bad} points abhi galat hain.`):L("Every point is classified correctly. No more updates.","Har point sahi. Aur update nahi.")}
 body("d-perc").append(row(btn("Next mistake",step),btn("Reset",reset,"btn quiet")),box,m);w=[0,0];n=0;last=null;onLang(draw)})();
panel("d-sig",[["w","weight w",.5,6,.5,1],["t","threshold",.1,.9,.1,.5]],({w,t})=>{const s=x=>1/(1+Math.exp(-w*x)),cut=Math.log(t/(1-t))/w;
 return[[plot({x:[-6,6],y:[-.1,1.1],curves:[[s,"--a"]],lines:[[-6,t,6,t,"--mut"],[cut,0,cut,1,"--o"]]})],`Predict 1 when x is at least ${fx(cut)}. A larger w makes the curve steeper, so the model is more sure.`,`x kam se kam ${fx(cut)} ho to 1. Bada w curve ko khada karta hai, model zyada pakka.`]});
