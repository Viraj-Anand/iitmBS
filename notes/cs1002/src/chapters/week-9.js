(()=>{
  let n=4;const pic=el('div'),m=say();
  function draw(){const calls=[];for(let k=n;k>=0;k--)calls.push(k);
    const down=calls.map(k=>`fact(${k})`+(k>0?' calls fact('+(k-1)+')':' is the base case'));
    let val=1;const up=[];for(let k=0;k<=n;k++){if(k>0)val=val*k;up.push(`fact(${k}) = ${val}`)}
    pic.replaceChildren(el('pre',{text:down.join('\n')}),el('pre',{text:up.join('\n')}));
    m.textContent=L(`fact(${n}) unwinds back to ${val}.`,`fact(${n}) khul kar ${val} ban jaata hai.`)}
  body('d-rec').append(slider('n',1,6,1,n,v=>String(v),v=>{n=v;draw()}),pic,m);onLang(draw)
})();
(()=>{
  const arr=[2,5,8,12,16,23,38,45,56,72];let target=23;const pic=el('div'),m=say();
  function draw(){let lo=0,hi=arr.length-1,steps=[];
    while(lo<=hi){const mid=Math.floor((lo+hi)/2);steps.push([lo,hi,mid,arr[mid]]);if(arr[mid]===target)break;if(arr[mid]<target)lo=mid+1;else hi=mid-1}
    pic.replaceChildren(el('pre',{text:'['+arr.join(', ')+']'}),tab(['low','high','mid','arr[mid]'],steps));
    m.textContent=L(`Searching for ${target} takes ${steps.length} step(s).`,`${target} dhoondne mein ${steps.length} step(s) lagte hain.`)}
  body('d-bin').append(choice(L('target','target'),arr.map(x=>[String(x),x]),target,v=>{target=v;draw()}),pic,m);onLang(draw)
})();
