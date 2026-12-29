(()=>{
  let lv=5,n=4,s=2;const out=el('div'),box=body('d-raid');
  const paint=()=>{const min={0:2,1:2,5:3,6:4,10:4}[lv],ok=n>=min&&(lv!==10||n%2===0),safe={0:0,1:n-1,5:1,6:2,10:1}[lv];out.replaceChildren(line(ok?L(`Usable: ${A.raid(lv,n,s)} TB of ${n*s} TB. Survives any ${safe} failed disk(s).`,`Kaam ki jagah: ${n*s} TB mein se ${A.raid(lv,n,s)} TB. Koi bhi ${safe} disk fail sah leta hai.`):L(`RAID ${lv} needs at least ${min} disks${lv===10?', in pairs':''}.`,`RAID ${lv} ko kam se kam ${min} disk chahiye${lv===10?', jodon mein':''}.`)))};
  const draw=()=>{box.replaceChildren(row(choice('RAID',[0,1,5,6,10].map(x=>['RAID '+x,x]),lv,v=>{lv=v;paint()})),slider(L('Disks','Disks'),2,8,1,n,String,v=>{n=v;paint()}),slider(L('Size of each (TB)','Har ek ka size (TB)'),1,8,1,s,String,v=>{s=v;paint()}),out);paint()};onLang(draw);
})();
(()=>{
  const box=body('d-git');
  stepper(box,()=>[['New file notes.txt: untracked, only in the working tree.','Nayi file notes.txt: untracked, sirf working tree mein.',pre('?? notes.txt')],['git add notes.txt: now staged.','git add notes.txt: ab staged.',pre('A  notes.txt')],['git commit -m "add notes": saved in history, the tree is clean.','git commit -m "add notes": history mein save, tree saaf.',pre('nothing to commit, working tree clean')],['Edit the file: modified but not staged.','File badlo: modified par staged nahi.',pre(' M notes.txt')],['git add, then edit again: one version is staged, a newer one is not. commit saves only the staged one.','git add, phir badlo: ek version staged, naya nahi. commit sirf staged wala save karta hai.',pre('MM notes.txt')]]);
})();
