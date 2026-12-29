/* top of the page: averages of dice pile up into a bell as more dice are averaged */
(()=>{const box=$('#net2');if(!box)return;let n=1;const pic=el('div'),m=say();
  function dist(n){let d=[1];for(let k=0;k<n;k++){const e=Array(d.length+5).fill(0);d.forEach((p,i)=>{for(let f=0;f<6;f++)e[i+f]+=p/6});d=e}return d}
  function draw(){const d=dist(n),W=440,H=170,g=svg(W,H,L('Distribution of the average of dice','Dice ke average ka distribution')),top=Math.max(...d),w=400/d.length;g.style.cssText='display:block;width:100%';
    d.forEach((p,i)=>g.append(S('rect',{x:20+i*w,y:140-120*p/top,width:Math.max(1,w-1),height:120*p/top,style:'fill:var(--a)'})));
    [1,2,3,4,5,6].forEach(v=>g.append(S('text',{x:20+w/2+(v-1)/5*(400-w),y:158,'text-anchor':'middle',style:'font:12px sans-serif;fill:var(--mut)'},String(v))));
    pic.replaceChildren(g);const sd=Math.sqrt(35/12/n);m.textContent=L(`Average of ${n} dice. Mean stays 3.5, standard deviation is ${sd.toFixed(2)}.`,`${n} dice ka average. Mean 3.5 hi rehta hai, standard deviation ${sd.toFixed(2)}.`)}
  box.append(pic,el('div',{class:'dctl'},slider(L('Number of dice','Dice ki ginti'),1,30,1,n,x=>String(x),x=>{n=x;draw()})),m);onLang(draw)})();
