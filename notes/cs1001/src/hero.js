/* top of the page: filter a small set of shopping bills and watch count and sum */
(()=>{const box=$('#net2');if(!box)return;const bills=[['Asha',520,'Food'],['Ravi',180,'Books'],['Meena',750,'Food'],['John',90,'Food'],['Sara',430,'Books'],['Dev',660,'Toys']];
  let min=300,cat='all';const pic=el('div'),m=say();
  function draw(){const hit=b=>b[1]>=min&&(cat==='all'||b[2]===cat),sel=bills.filter(hit);
    pic.replaceChildren(el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('tbody',{},...bills.map(b=>el('tr',{style:hit(b)?'font-weight:700':'opacity:.35'},...b.map(c=>el('td',{text:String(c)}))))))));
    m.textContent=L(`count = ${sel.length}, sum = ${sel.reduce((t,b)=>t+b[1],0)}. A filter decides which rows the loop adds.`,`count = ${sel.length}, sum = ${sel.reduce((t,b)=>t+b[1],0)}. Filter tay karta hai ki loop kaunsi rows jode.`)}
  box.append(pic,el('div',{class:'dctl'},slider(L('Amount at least','Kam se kam amount'),0,700,50,min,v=>String(v),v=>{min=v;draw()}),choice(L('Category','Category'),[['all','all'],['Food','Food'],['Books','Books']],cat,v=>{cat=v;draw()})),m);onLang(draw)})();
