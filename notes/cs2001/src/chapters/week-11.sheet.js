const mem={
 backup:'[[Incremental: since last backup. Differential: since last full. ~~ Incremental: pichle backup se. Differential: pichle full se.]]',
 log:'[[Commit: redo. No end: undo. ~~ Commit: redo. Ant nahi: undo.]]',
 raid:'[[0 stripes, 1 mirrors, 5 one parity, 6 two. ~~ 0 stripe, 1 mirror, 5 ek parity, 6 do.]]'};
module.exports={mem,sheet:[['Recovery',[
 ['Restore','[[which backups ~~ kaunse backups]]','=full + all incrementals, or full + last differential','backup','backup'],
 ['Log record','[[write ahead ~~ pehle log]]','=⟨Ti, X, old, new⟩','log','log'],
 ['Checkpoint','[[shorten recovery ~~ recovery chhoti]]','=ignore what ended before it','[[Still undo active ones. ~~ Active wale phir bhi undo.]]','log']]],
 ['RAID',[
 ['Usable','[[of n disks ~~ n disks mein]]','n,\\ n/2,\\ n-1,\\ n-2','raid','raid'],
 ['Rebuild','[[parity ~~ parity]]','=XOR of the surviving blocks','[[One parity, one failure. ~~ Ek parity, ek failure.]]','raid']]]],
mistakes:['[[Restoring only the last incremental. ~~ Sirf aakhri incremental restore karna.]]','[[Undoing a committed transaction. ~~ Commit hue transaction ko undo karna.]]','[[Calling RAID a backup. ~~ RAID ko backup kehna.]]']};
