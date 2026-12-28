/* freezing */
(()=>{
  const L=[['block 1',38720],['block 2',370816],['block 3',1475328],['block 4',5899776],['new last layer',2565]];let f=4,n=500;const W=620,pic=svg(W,170,'Layers of a network, frozen or free'),m=say();
  function draw(){pic.replaceChildren();L.forEach(([t,k],i)=>{const z=i<f&&i<4,x=8+i*122;pic.append(S('rect',{x,y:20,width:110,height:90,rx:8,class:z?'f-m':'f-b',opacity:z?.3:1}),S('text',{x:x+55,y:134,class:'lab','text-anchor':'middle'},t),S('text',{x:x+55,y:156,class:'tick','text-anchor':'middle'},k.toLocaleString('en')))});const s=L.reduce((a,l,i)=>a+(i<f&&i<4?0:l[1]),0);m.textContent=`${s.toLocaleString('en')} numbers are learned from ${n} pictures, that is ${Math.round(s/n).toLocaleString('en')} for each picture. `+(f===4?'Only the new last layer learns. This works even with few pictures.':f===0?'Everything is learned again. With few pictures it will overfit.':'The later layers are adapted to the new task. This needs more pictures and small steps.')}
  body('d-frz').append(pic,slider('Frozen blocks',0,4,1,f,v=>v,v=>{f=v;draw()}),slider('Pictures',100,20000,100,n,v=>v.toLocaleString('en'),v=>{n=v;draw()}),m);draw();
})();
