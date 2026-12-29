const G5={P:{A:[35,110],B:[130,40],C:[130,180],D:[235,40],E:[235,180],F:[325,110]},E:[['A','B',4],['A','C',2],['B','C',1],['B','D',5],['C','D',8],['C','E',10],['D','E',2],['D','F',6],['E','F',3]]};
(()=>{const V=Object.keys(G5.P);let s='A';const box=body('d-dij'),top=el('div'),hold=el('div');let restart;box.append(top,hold);
  restart=stepper(hold,()=>{const r=A.dijkstra(V,G5.E,s,false);return r.log.map(x=>{const note=Object.fromEntries(V.map(v=>[v,x.d[v]===Infinity?'∞':x.d[v]])),edges=new Set(x.done.filter(v=>x.par[v]).map(v=>x.par[v]+'>'+v));
    return[`Fix ${x.u} at distance ${x.d[x.u]}, then update its neighbours. Fixed: ${x.done.join(' ')}.`,`${x.u} ko doori ${x.d[x.u]} par pakka karo, phir padosi update karo. Pakke: ${x.done.join(' ')}.`,graph(G5.P,G5.E,{on:new Set(x.done),edges,note})]})});
  onLang(()=>top.replaceChildren(row(choice('source',V.map(v=>[v,v]),s,v=>{s=v;restart()}))))})();
(()=>{const V=Object.keys(G5.P);let k='prim';const box=body('d-mst'),top=el('div'),hold=el('div');let restart;box.append(top,hold);
  const show=T=>graph(G5.P,G5.E,{edges:new Set(T.map(e=>e[0]+'>'+e[1])),on:new Set(T.flatMap(e=>[e[0],e[1]]))});
  restart=stepper(hold,()=>{if(k==='prim'){const r=A.prim(V,G5.E,'A');return r.T.map((e,i)=>{const w=r.T.slice(0,i+1).reduce((a,x)=>a+x[2],0);return[`Add ${e[0]}${e[1]} of weight ${e[2]}, the lightest edge leaving the tree. Total ${w}.`,`${e[0]}${e[1]} (weight ${e[2]}) jodo, tree se bahar jaata sabse halka edge. Total ${w}.`,show(r.T.slice(0,i+1))]})}
    return A.kruskal(V,G5.E).log.map(x=>{const w=x.T.reduce((a,e)=>a+e[2],0),n=x.e[0]+x.e[1];return[`Next lightest: ${n}, weight ${x.e[2]}. ${x.take?'Take it.':'Skip it, it would close a cycle.'} Total ${w}.`,`Agla sabse halka: ${n}, weight ${x.e[2]}. ${x.take?'Lo.':'Chhodo, cycle banti.'} Total ${w}.`,show(x.T)]})});
  onLang(()=>top.replaceChildren(row(choice('method',[['Prim','prim'],['Kruskal','kruskal']],k,v=>{k=v;restart()}))))})();
