(()=>{let t=null,n=0;const o=el('p',{class:'lab'}),m=say();
  const stop=()=>{if(t){clearInterval(t);t=null}};
  const draw=()=>{o.textContent=t?L('Publishing in ','Publish hoga ')+n+' s':''};
  body('d-nudge').append(row(btn('Post "Hate Mondays, hate my boss"',()=>{stop();n=5;m.textContent=L('You may still cancel.','Abhi cancel kar sakte ho.');t=setInterval(()=>{n--;if(n<=0){stop();m.textContent=L('Published.','Publish ho gaya.')}draw()},1000);draw()}),btn('Cancel',()=>{if(t){stop();draw();m.textContent=L('Cancelled: the pause helped.','Cancel: rukna kaam aaya.')}},'btn quiet')),o,m);onLang(draw)})();
