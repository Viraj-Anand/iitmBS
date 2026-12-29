(function(){
const q=require('../q.js');
function subnetDemo(){
  const box=body('d-subnet'); if(!box) return;
  let ip='192.168.1.130', prefix=26;
  const ipBox=el('input',{type:'text',value:ip,style:'width:140px'});
  const pfSl=slider(L('Prefix length (/N)','Prefix length (/N)'),16,30,1,prefix,v=>'/'+v,v=>{prefix=v;draw();});
  const msg=say();
  ipBox.addEventListener('input',()=>{ip=ipBox.value.trim();draw();});
  function draw(){
    try{
      const net=q.intToIp(q.networkOf(ip,prefix));
      const bc=q.intToIp(q.broadcastOf(ip,prefix));
      const total=Math.pow(2,32-prefix);
      const usable=Math.max(0,total-2);
      msg.textContent=L(ip+'/'+prefix+' -> network '+net+', broadcast '+bc+', '+usable+' usable hosts.',
        ip+'/'+prefix+' -> network '+net+', broadcast '+bc+', '+usable+' usable hosts.');
    }catch(e){ msg.textContent=L('Enter a valid IPv4 address.','Ek valid IPv4 address daalo.'); }
  }
  draw();
  box.append(row(el('label',{},L('Address: ','Address: ')),ipBox),row(pfSl),msg);
}
function cidrDemo(){
  const box=body('d-cidr'); if(!box) return;
  let a='10.0.0.5', b='10.0.0.200', prefix=24;
  const aBox=el('input',{type:'text',value:a,style:'width:140px'});
  const bBox=el('input',{type:'text',value:b,style:'width:140px'});
  const pfSl=slider(L('Prefix length (/N)','Prefix length (/N)'),16,30,1,prefix,v=>'/'+v,v=>{prefix=v;draw();});
  const msg=say();
  aBox.addEventListener('input',()=>{a=aBox.value.trim();draw();});
  bBox.addEventListener('input',()=>{b=bBox.value.trim();draw();});
  function draw(){
    try{
      const same=q.sameSubnet(a,b,prefix);
      msg.textContent=same
        ? L(a+' and '+b+' ARE on the same /'+prefix+' subnet.', a+' aur '+b+' same /'+prefix+' subnet par HAIN.')
        : L(a+' and '+b+' are NOT on the same /'+prefix+' subnet.', a+' aur '+b+' same /'+prefix+' subnet par NAHI hain.');
    }catch(e){ msg.textContent=L('Enter two valid IPv4 addresses.','Do valid IPv4 addresses daalo.'); }
  }
  draw();
  box.append(row(el('label',{},L('Address A: ','Address A: ')),aBox),row(el('label',{},L('Address B: ','Address B: ')),bBox),row(pfSl),msg);
}
subnetDemo(); cidrDemo();
})();
