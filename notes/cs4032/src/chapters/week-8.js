(function(){
function backpatchDemo(){
  const box=body('d-backpatch'); if(!box) return;
  let phase=0;
  const code=[];
  let truelist=[], falselist=[];
  const pre=el('pre',{class:'c'}); const msg=say();
  function numbered(){ return code.map((l,i)=>(i+1)+': '+l).join('\n'); }
  function draw(){ pre.textContent = numbered() || L('(nothing emitted yet)','(abhi kuch nahi bana)'); }
  const stages=[
    ()=>{ code.push('if a < b goto _'); truelist=[code.length]; msg.textContent=L('Emitted the conditional jump with a blank target, remembered as truelist = ['+truelist+'].','Conditional jump khaali target ke saath bana, truelist = ['+truelist+'] yaad rakha.'); },
    ()=>{ code.push('goto _'); falselist=[code.length]; msg.textContent=L('Emitted the fall-through jump with a blank target, remembered as falselist = ['+falselist+'].','Fall-through jump khaali target ke saath bana, falselist = ['+falselist+'] yaad rakha.'); },
    ()=>{ code.push('x = 1'); msg.textContent=L('Generated the if-body. Now we finally know where to send the truelist: right here, instruction '+code.length+'.','If-body bana. Ab pata chal gaya truelist kahan bhejein: yahin, instruction '+code.length+'.'); },
    ()=>{ const t=code.length; code[truelist[0]-1]='if a < b goto '+t; msg.textContent=L('Backpatched truelist: instruction '+truelist[0]+' now jumps to '+t+'.','Truelist backpatch hua: instruction '+truelist[0]+' ab '+t+' tak jump karta hai.'); },
    ()=>{ const t=code.length+1; code[falselist[0]-1]='goto '+t; msg.textContent=L('Backpatched falselist: instruction '+falselist[0]+' now jumps past the whole if-statement, to '+t+'.','Falselist backpatch hua: instruction '+falselist[0]+' ab poore if-statement ke aage, '+t+' tak jump karta hai.'); },
  ];
  function next(){ if(phase<stages.length){ stages[phase](); phase++; draw(); } else { msg.textContent=L('All done - every blank has been patched.','Sab ho gaya - har khaali jagah patch ho chuki hai.'); } }
  function reset(){ phase=0; code.length=0; truelist=[]; falselist=[]; draw(); msg.textContent=L('Start: generating if (a<b) x=1;','Shuru: if (a<b) x=1; generate ho raha hai.'); }
  reset();
  box.append(pre,row(btn(L('Next step','Agla step'),next),btn(L('Reset','Reset'),reset)),msg);
}
backpatchDemo();
})();
