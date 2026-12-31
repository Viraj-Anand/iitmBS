/* top of the page: a program with a wrong comparison. All three paths can be tested without ever seeing it */
(()=>{const box=$('#bug');if(!box)return;
  const CODE=['fee = 40','if total > 500:','    fee = 0','elif member and total >= 300:','    fee = 0','return fee'],
    N={1:[110,24],2:[110,82],3:[36,150],4:[184,150],5:[184,218],6:[110,276]},E=['1-2','2-3','2-4','3-6','4-5','4-6','5-6'];
  let total=250,member=false,runs=[],timer=0,found=false;
  const path=(t,m)=>t>500?[1,2,3,6]:m&&t>=300?[1,2,4,5,6]:[1,2,4,6],out=(t,m)=>path(t,m).length===4&&!path(t,m).includes(3)?40:0,want=(t,m)=>t>=(m?300:500)?0:40;
  const code=el('ol',{class:'code','aria-label':'The program'},...CODE.map(c=>el('li',{},el('code',{text:c})))),g=svg(224,300,'Control flow graph of the program'),spec=el('p',{class:'spec'}),head=el('div',{class:'ask'}),log=el('ul',{class:'log'}),msg=say();
  E.forEach(e=>{const[a,b]=e.split('-').map(k=>N[k]),k=e==='4-6'?`M${a}Q128 205 ${b}`:`M${a}L${b}`;g.append(S('path',{d:k,class:'ed','data-e':e}))});
  for(const k in N){const n=S('g',{class:'no','data-n':k});n.append(S('circle',{cx:N[k][0],cy:N[k][1],r:17}),S('text',{x:N[k][0],y:N[k][1]+5},k));g.append(n)}
  const show=(P,k)=>{const now=P.slice(0,k);$$('li',code).forEach((l,i)=>l.classList.toggle('on',now.includes(i+1)));$$('.no',g).forEach(n=>n.classList.toggle('on',now.includes(+n.dataset.n)));$$('.ed',g).forEach(e=>{const[a,b]=e.dataset.e.split('-').map(Number),i=now.indexOf(a);e.classList.toggle('on',i>=0&&now[i+1]===b)})};
  const verdict=()=>{const last=runs[runs.length-1];if(!last){msg.textContent=L('Choose an order and run the test.','Ek order chuno aur test chalao.');return}
    const paths=new Set(runs.map(r=>path(...r).join())).size,[t,m]=last;
    msg.textContent=out(t,m)!==want(t,m)?L('Found. At exactly 500 the program still charges 40, because line 2 says > and the rule means ≥. Test the borders first.','Mil gaya. Theek 500 par bhi program 40 leta hai, kyunki line 2 mein > likha hai aur niyam ka matlab ≥ hai. Pehle seema wali values test karo.')
     :t===500&&m?L('Close. Line 2 is wrong here too, but line 4 repairs the result for a member. The fault is there, and nobody sees it.','Bahut paas. Line 2 yahan bhi galat hai, par member ke liye line 4 nateeja sahi kar deti hai. Galti hai, par dikhti nahin.')
     :paths===3&&!found?L('Correct result. You have now walked every path, and the mistake is still hidden.','Nateeja sahi hai. Ab tum har path par chal chuke ho, aur galti abhi bhi chhupi hai.')
     :L('Correct result. The mistake is still there.','Nateeja sahi hai. Galti abhi bhi wahin hai.')};
  const chips=()=>log.replaceChildren(...runs.slice(-6).map(([t,m])=>{const ok=out(t,m)===want(t,m);return el('li',{class:ok?'ok':'no-ok'},`${t}${m?L(', member',', member'):''}: `+(ok?L('pass','pass'):L('fail','fail')))}));
  function run(){clearInterval(timer);const P=path(total,member);runs.push([total,member]);if(out(total,member)!==want(total,member))found=true;let k=matchMedia('(prefers-reduced-motion:reduce)').matches?P.length:1;show(P,k);const end=()=>{chips();verdict()};if(k===P.length)return end();msg.textContent='';timer=setInterval(()=>{show(P,++k);if(k>=P.length){clearInterval(timer);end()}},260)}
  function build(){clearInterval(timer);spec.replaceChildren(el('b',{text:L('The rule: ','Niyam: ')}),L('delivery costs 40 rupees. It is free from 500 rupees, for members from 300.','delivery 40 rupaye ki hai. 500 rupaye se free hai, members ke liye 300 se.'));
    const cb=el('input',{type:'checkbox',on:{change:()=>{member=cb.checked}}});cb.checked=member;
    head.replaceChildren(slider(L('Order in rupees','Order rupaye mein'),0,800,50,total,v=>String(v),v=>{total=v}),el('label',{class:'mem'},cb,L('Member','Member')),btn(L('Run the test','Test chalao'),run));
    show(runs.length?path(...runs[runs.length-1]):[],9);chips();verdict()}
  box.append(spec,el('div',{class:'two'},code,g),head,log,msg);onLang(build)})();
