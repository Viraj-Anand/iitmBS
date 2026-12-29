module.exports=({group,mcq,mc})=>{
mc('attacks','[[What is the correct order of steps for a classic stack-smashing attack to redirect control? ~~ Classic stack-smashing attack mein control redirect karne ke kadam ka sahi order kya hai?]]',[
 ['put machine code in a buffer, overflow the buffer to overwrite the saved return address, let the function return into that code',1,'Right: the injected code is placed first, then the overflow redirects execution to it on return.'],
 ['overwrite the return address first, then try to fit any code in afterwards',0,'The code needs to already be in memory, usually in the same input, before the return address is overwritten to point at it.'],
 ['ask the operating system for permission to run arbitrary code',0,'This attack works by abusing a programming bug, not by asking for permission.'],
 ['recompile the vulnerable program with the attacker\u2019s own compiler',0,'The attacker never needs access to recompile the target program.']],
 '[[What two things does the attacker need: a place for code, and a way to reach it? ~~ Attacker ko do cheezein chahiye: code ki jagah, aur wahan pahunchne ka raasta.]]','[[The code sits in the overflowed input itself, and the overwritten return address is the way to reach it. ~~ Code overflow hue input mein hi hota hai, aur overwritten return address wahan pahunchne ka raasta hai.]]');
group('[[Side channels ~~ Side channels]]');
mc('defense','[[A program\u2019s memory access pattern depends on the value of a secret key. Which kind of attack is this most directly vulnerable to? ~~ Program ka memory access pattern secret key ki value par nirbhar hai. Ye kis tarah ke attack ke liye sabse seedha vulnerable hai?]]',[
 ['a cache-timing side-channel attack',1,'Right: timing which cache lines are touched can leak which memory addresses depended on the key.'],
 ['a buffer overflow',0,'Nothing here is about writing past a fixed-size buffer.'],
 ['a fork bomb',0,'This is about resource exhaustion, unrelated to a key-dependent access pattern.'],
 ['a deadlock',0,'Deadlock is about resource waiting, not about leaking secret-dependent information.']],
 '[[What does the attacker measure: the data itself, or something about how it was used? ~~ Attacker kya measure karta hai: data khud, ya use kaise kiya gaya uske baare mein kuch?]]','[[The attacker measures timing or cache behaviour, never reading the key\u2019s memory directly. ~~ Attacker timing ya cache behaviour measure karta hai, key ki memory seedha kabhi nahi padhta.]]');
};
