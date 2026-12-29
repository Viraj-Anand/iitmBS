(function(){
function cwndDemo(){
  const box=body('d-cwnd'); if(!box) return;
  let ssthresh=16, cwnd=1, rtt=0;
  const log=[];
  const ssSl=slider(L('Ssthresh (MSS)','Ssthresh (MSS)'),4,32,2,ssthresh,v=>v,v=>{ssthresh=v;reset();});
  const bar=el('div',{style:'display:flex;align-items:flex-end;gap:2px;height:140px;border-bottom:2px solid #888;margin:10px 0;overflow-x:auto'});
  const msg=say();
  function draw(){
    bar.replaceChildren(...log.map((v,i)=>{
      const h=Math.min(130,v*4);
      return el('div',{style:`width:18px;height:${h}px;background:${v>=ssthresh?'#e67':'#5a7'};flex:0 0 auto`,title:'RTT '+i+': cwnd='+v});
    }));
    msg.textContent=L('RTT '+rtt+': cwnd = '+cwnd+' MSS'+(cwnd<ssthresh?' (slow start, doubling)':' (congestion avoidance, +1)'),
      'RTT '+rtt+': cwnd = '+cwnd+' MSS'+(cwnd<ssthresh?' (slow start, double ho raha)':' (congestion avoidance, +1)'));
  }
  function reset(){cwnd=1;rtt=0;log.length=0;log.push(cwnd);draw();}
  function step(){
    rtt++;
    if(cwnd<ssthresh) cwnd=Math.min(ssthresh,cwnd*2); else cwnd=cwnd+1;
    log.push(cwnd); draw();
  }
  reset();
  box.append(row(ssSl),bar,msg,row(btn(L('Next RTT','Agla RTT'),step),btn(L('Reset','Reset'),reset)));
}
function renoDemo(){
  const box=body('d-reno'); if(!box) return;
  let cwnd=24;
  const cwSl=slider(L('Cwnd before the event (MSS)','Event se pehle cwnd (MSS)'),4,40,2,cwnd,v=>v,v=>{cwnd=v;draw();});
  const msg=say();
  function draw(){
    msg.textContent=L('Current cwnd = '+cwnd+' MSS. Pick an event to see what Reno does.',
      'Abhi cwnd = '+cwnd+' MSS. Event choose karo dekhne ke liye Reno kya karta hai.');
  }
  function dupAck(){
    const ns=Math.max(1,Math.round(cwnd/2));
    msg.textContent=L('3 duplicate ACKs: ssthresh = cwnd/2 = '+ns+' MSS, cwnd drops straight to '+ns+' MSS (congestion avoidance resumes from there, not slow start).',
      '3 duplicate ACKs: ssthresh = cwnd/2 = '+ns+' MSS, cwnd seedha '+ns+' MSS tak girta hai (wahin se congestion avoidance, slow start nahi).');
  }
  function timeout(){
    msg.textContent=L('Timeout: ssthresh = cwnd/2 = '+Math.max(1,Math.round(cwnd/2))+' MSS, but cwnd drops all the way to 1 MSS and slow start restarts from scratch.',
      'Timeout: ssthresh = cwnd/2 = '+Math.max(1,Math.round(cwnd/2))+' MSS, lekin cwnd seedha 1 MSS tak gir jaata hai aur slow start phir se shuru.');
  }
  draw();
  box.append(row(cwSl),msg,row(btn(L('3 duplicate ACKs','3 duplicate ACKs'),dupAck),btn(L('Timeout','Timeout'),timeout),btn(L('Reset','Reset'),draw)));
}
cwndDemo(); renoDemo();
})();
