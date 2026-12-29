sorter('d-stack',['Application','Transport','Network','Link'],[
 ['HTTP, the protocol a browser uses to ask for a web page.','',0,'HTTP speaks in requests and pages: application layer.'],
 ['TCP, which gets a stream of bytes from one process to another reliably.','',1,'TCP is a transport-layer protocol.'],
 ['IP, which finds a path for a packet across many networks.','',2,'IP is the network layer.'],
 ['Ethernet, which moves a frame across one physical wire or switch.','',3,'Ethernet is a link-layer protocol, for one hop.'],
 ['DNS, which turns a name like example.com into an address.','',0,'DNS is an application-layer protocol, like HTTP.'],
 ['UDP, which sends datagrams quickly with no guarantee of delivery.','',1,'UDP is a transport-layer protocol, like TCP.']
]);
(()=>{const BOX=body('d-header');let off=5;const out=el('div'),m=say();
  const draw=()=>{out.replaceChildren(el('div',{class:'cell'},el('small',{text:'data offset'}),el('b',{text:String(off)})),el('div',{class:'cell'},el('small',{text:'header length'}),el('b',{text:(off*4)+' bytes'})));
    m.textContent=L(`Header length = data offset \u00d7 4 = ${off} \u00d7 4 = ${off*4} bytes. 20 bytes is the minimum; anything above that is options.`,`Header length = data offset \u00d7 4 = ${off} \u00d7 4 = ${off*4} bytes. 20 bytes minimum hai; usse zyada options hain.`)};
  BOX.append(slider(L('Data offset (words)','Data offset (words)'),5,15,1,off,v=>String(v),v=>{off=v;draw()}),out,m);draw();onLang(draw);
})();
