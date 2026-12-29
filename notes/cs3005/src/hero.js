/* top of the page: eight bytes of memory and a pointer that you can move and write through */
(()=>{const box=$('#mem');if(!box)return;let p=2;const a=[12,7,31,5,18,42,9,26],grid=el('div',{class:'cells'}),m=say();
  const draw=()=>{grid.replaceChildren(...a.map((v,i)=>{const b=btn('',()=>{p=i;draw()},'cell');b.setAttribute('aria-pressed',i===p);b.append(el('small',{text:String(1000+4*i)}),el('b',{text:String(v)}),el('i',{text:i===p?'p':''}));return b}));
    m.textContent=L(`int *p = &a[${p}];  p holds ${1000+4*p}, and *p is ${a[p]}.`,`int *p = &a[${p}];  p mein ${1000+4*p} hai, aur *p = ${a[p]}.`)};
  const act=el('div',{class:'ctl'});
  const build=()=>{act.replaceChildren(btn('(*p)++',()=>{a[p]++;draw()}),btn('p++',()=>{p=(p+1)%a.length;draw()}),btn('p--',()=>{p=(p+a.length-1)%a.length;draw()},'btn quiet'));draw()};
  box.append(grid,act,m);onLang(build)})();
