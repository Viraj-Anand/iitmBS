(function(){
function hiddenDemo(){
  const box=body('d-hidden'); if(!box) return;
  let hidden=true, both=true;
  const msg=say();
  const dia=el('div',{style:'display:flex;gap:40px;align-items:center;margin:10px 0'},
    el('div',{style:'text-align:center'},el('div',{style:'font-weight:bold'},'A')),
    el('div',{style:'text-align:center'},el('div',{style:'font-weight:bold'},'B (receiver)')),
    el('div',{style:'text-align:center'},el('div',{style:'font-weight:bold'},'C')));
  function draw(){
    if(!both){
      msg.textContent=L('Only one of A, C transmits - no collision at B regardless of hidden-ness.','A, C mein se sirf ek transmit karta hai - B par collision nahi hoti, hidden ho ya na ho.');
    } else if(hidden){
      msg.textContent=L('A and C cannot hear each other, both sense idle, both transmit to B at once -> collision at B that neither could detect.','A aur C ek doosre ko sun nahi sakte, dono idle sunte hain, dono ek saath B ko bhejte hain -> B par collision, jo kisi ne pakdi nahi.');
    } else {
      msg.textContent=L('A and C CAN hear each other here, so whichever senses the other transmitting first stays quiet - no collision.','Yahan A aur C ek doosre ko SUN sakte hain, to jo pehle doosre ko transmit karte sunta hai wo chup rehta hai - collision nahi.');
    }
  }
  const hiddenToggle=choice(L('Can A and C hear each other?','Kya A aur C ek doosre ko sun sakte hain?'),
    [[L('No (hidden)','Nahi (hidden)'),'yes'],[L('Yes','Haan'),'no']],'yes',v=>{hidden=(v==='yes');draw();});
  const bothToggle=choice(L('Do both transmit at the same time?','Kya dono ek saath transmit karte hain?'),
    [[L('Yes','Haan'),'yes'],[L('No, only one','Nahi, sirf ek'),'no']],'yes',v=>{both=(v==='yes');draw();});
  draw();
  box.append(dia,row(hiddenToggle),row(bothToggle),msg);
}
function caDemo(){
  const box=body('d-ca'); if(!box) return;
  const stages=[
    [L('Sense the channel','Channel sense karo'),L('Is it idle right now?','Abhi idle hai?')],
    [L('DIFS','DIFS'),L('Wait a short fixed gap even if idle, to let any ACK finish.','Idle ho bhi to ek chhota fixed gap wait karo, koi ACK finish hone de.')],
    [L('Random backoff','Random backoff'),L('Wait a random extra slot count, counting down only while the channel stays idle.','Ek random extra slots wait karo, ginti sirf tab jab channel idle rahe.')],
    [L('Send data frame','Data frame bhejo'),L('Backoff reached zero and channel still idle - transmit now.','Backoff zero hua aur channel abhi bhi idle - ab transmit karo.')],
    [L('Wait for ACK','ACK ka wait karo'),L('Receiver sends a link-layer ACK if the frame arrived intact.','Receiver ek link-layer ACK bhejta hai agar frame theek pahuncha.')],
  ];
  let i=0;
  const msg=say();
  function draw(){
    const [name,desc]=stages[i];
    msg.textContent=name+': '+desc;
  }
  draw();
  box.append(msg,row(btn(L('Next stage','Agla stage'),()=>{i=Math.min(stages.length-1,i+1);draw();}),btn(L('Restart','Restart'),()=>{i=0;draw();})));
}
hiddenDemo(); caDemo();
})();
