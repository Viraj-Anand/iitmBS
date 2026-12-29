(()=>{
  const col=s=>s.split('').filter((c,i,a)=>c!==a[i-1]).filter(c=>c!=='_').join('');
  pickshow('d-ctc',[['cc_aa_t','cc_aa_t'],['hel_lo_','hel_lo_'],['hello','hello'],['__ggoo_d','__ggoo_d']],s=>({pre:`frames : ${s.split('').join(' ')}\nmerged : ${s.split('').filter((c,i,a)=>c!==a[i-1]).join('')}\ntext   : ${col(s)}`,note:L('_ is the blank. Without it a double letter would merge into one.','_ blank hai. Iske bina double akshar ek ho jaata.')}));
  calc('d-wer',[['substitutions',0,10,1,1],['deletions',0,10,1,1],['insertions',0,10,1,0],['reference words',1,20,1,4]],([s,d,i,n])=>s+d>n?{note:L('Substitutions plus deletions cannot exceed the reference words.','Substitutions aur deletions reference shabdon se zyada nahi.')}:{head:['quantity','value'],rows:[['errors',s+d+i],['WER',fx((s+d+i)/n,2)]],note:(s+d+i)>n?L('Above 1: more errors than words.','1 se upar: shabdon se zyada galtiyan.'):L('Lower is better.','Kam behtar.')});
})();
