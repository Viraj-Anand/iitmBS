const {diskFCFS,diskSSTF,diskSCAN}=require('../q.js');
module.exports=({group,num,mcq,multiq,mc})=>{
mc('disk','[[What is the main weakness of SSTF disk scheduling? ~~ SSTF disk scheduling ki sabse badi kami kya hai?]]',[
 ['a far-away request can be starved if nearer requests keep arriving',1,'Right: SSTF always prefers the nearest request, so a distant one can wait indefinitely.'],
 ['it always moves the head further than FCFS does',0,'SSTF usually moves the head less than FCFS, not more.'],
 ['it cannot be used with more than two requests',0,'It works for any number of pending requests.'],
 ['it always serves requests in their arrival order',0,'That describes FCFS, not SSTF.']],
 '[[What happens if new, nearby requests keep arriving while one far request waits? ~~ Agar naye, paas wale requests aate rahein jab ek door wala intezaar kar raha ho, to kya hota hai?]]','[[SSTF keeps choosing the nearer ones, so the far one can starve. ~~ SSTF paas wale hi chunta rehta hai, isliye door wala starve ho sakta hai.]]');
group('[[Head movement ~~ Head movement]]');
num('FCFS total movement','disk',[[50,[62,10,90,35]],[20,[45,5,70]],[100,[20,150,60]]],(start,reqs)=>{const a=diskFCFS(start,reqs);return{q:`[[The head starts at track ${start}. Requests arrive in this order: ${reqs.join(', ')}. Using FCFS, what is the total head movement, in tracks? ~~ Head track ${start} par hai. Requests is order mein aati hain: ${reqs.join(', ')}. FCFS use karte hue, total head movement kitna hai?]]`,a,
 w:[],h:'[[Add up the distance from one request to the next, in the order given. ~~ Diye gaye order mein ek request se agli tak ki doori jodo.]]',s:`<p>Total = ${a} tracks.</p>`}});
num('SSTF total movement','disk',[[50,[62,10,90,35]],[20,[45,5,70]],[100,[20,150,60]]],(start,reqs)=>{const a=diskSSTF(start,reqs);return{q:`[[The same requests, ${reqs.join(', ')}, starting at track ${start}, but now served with SSTF. What is the total head movement? ~~ Wahi requests, ${reqs.join(', ')}, track ${start} se shuru, par ab SSTF se. Total head movement kitna hai?]]`,a,
 w:[],h:'[[At each step, go to whichever pending request is nearest right now. ~~ Har kadam par, jo pending request sabse paas ho wahan jao.]]',s:`<p>Total = ${a} tracks.</p>`}});
multiq('Hard links','fs','[[Which statements about hard links are true? ~~ Hard links ke baare mein kaunse statements sahi hain?]]',[
 ['two hard links to the same file share one inode',1],['a file\u2019s data is freed only once every hard link to it is removed',1],['a hard link is a copy of the file\u2019s data, stored separately',0],['renaming a file through one hard link changes what the other hard link points to',0]],
 '[[Does a hard link point at a name, or at the data itself? ~~ Hard link naam ki taraf hai, ya data ki taraf?]]','[[Both names point to the same inode; renaming one is just a change to one directory entry. ~~ Dono naam ek hi inode ki taraf hain; ek ka naam badalna sirf ek directory entry badalta hai.]]');
};
