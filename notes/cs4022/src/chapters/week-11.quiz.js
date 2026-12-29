module.exports=({group,mcq,mc})=>{
mcq('What logging guarantees','internals','[[What does write-ahead logging guarantee if the system crashes in the middle of an operation? ~~ Agar operation ke beech system crash ho jaaye to write-ahead logging kya guarantee karta hai?]]',[
 ['on reboot, either the whole operation is replayed from the log, or none of it is',1],['the operation always completes before the crash, so logging is never needed',0],['some of the operation\u2019s writes can be applied and others left half-done',0],['the log itself can never be lost, even if the disk fails entirely',0]],
 '[[What decides whether the log is replayed or thrown away on reboot? ~~ Reboot par log replay hoga ya phenka jaayega, ye kya tay karta hai?]]','[[The presence of a commit record: with it, replay; without it, discard. ~~ Commit record ka hona: agar hai to replay, nahi to chhod do.]]');
mc('security','[[A file has permission rw-r-----. Dinesh is in the file\u2019s group but is not its owner. What can Dinesh do? ~~ File ki permission rw-r----- hai. Dinesh file ke group mein hai par owner nahi. Dinesh kya kar sakta hai?]]',[
 ['read it, but not write to it',1,'Right: the group bits here are r--, read only.'],
 ['read and write it, like the owner',0,'Only the owner gets the first set of bits, rw-; the group gets the second set, r--.'],
 ['nothing at all',0,'The group does have the read bit set.'],
 ['write it, but not read it',0,'The group bits give read, not write.']],
 '[[Which set of three bits applies to someone in the group but not the owner? ~~ Owner na hoke group mein hone par kaunse teen bits lagu hote hain?]]','[[The middle set of three, here r--. ~~ Beech wale teen bits, yahan r--.]]');
};
