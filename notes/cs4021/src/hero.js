/* top of the page: greedy against dynamic programming on coins 1, 3, 4 */
(()=>{const box=$('#mem');if(!box)return;let n=6;const grid=el('div',{class:'cells'}),m=say();
  const draw=()=>{let r=n,g=0;[4,3,1].forEach(c=>{g+=Math.floor(r/c);r%=c});const d=[0];for(let i=1;i<=n;i++)d[i]=Math.min(...[1,3,4].filter(c=>c<=i).map(c=>d[i-c]+1));grid.replaceChildren(...[['greedy',g],['DP',d[n]]].map(([k,v])=>el('div',{class:'cell'},el('small',{text:k}),el('b',{text:String(v)}))));
    m.textContent=g>d[n]?L('Coins 1, 3, 4: greedy loses on '+n+'.','Coins 1, 3, 4: '+n+' par greedy haara.'):L('Coins 1, 3, 4: greedy is fine on '+n+'.','Coins 1, 3, 4: '+n+' par greedy theek.')};
  box.append(row(...[5,6,7,10].map(x=>btn(String(x),()=>{n=x;draw()},x===6?'btn':'btn quiet'))),grid,m);onLang(draw)})();
