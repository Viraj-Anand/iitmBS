const A=require('../algo.js');
module.exports=({group,num,mcq,multiq,mc})=>{
mc('args','[[A script is run as ./s.sh a "b c" d. What is &#36;#? ~~ Script ./s.sh a "b c" d se chali. &#36;# kya hai?]]',[
 ['3',1,'[[The quoted part is one argument. ~~ Quote wala hissa ek argument.]]'],['4',0,'[[Quotes keep b c together. ~~ Quote b c ko saath rakhta hai.]]'],['5',0,'[[The script name is not counted. ~~ Script ka naam nahi ginte.]]'],['2',0,'[[Count again. ~~ Dobara gino.]]']],
 '[[Quotes make one word. ~~ Quote ek shabd banata hai.]]','a, b c, d');
mc('test','[[Which is true when f is an existing directory? ~~ f maujood directory ho to kaunsa sach hai?]]',[
 ['[ -d f ]',1,'[[Right. ~~ Sahi.]]'],['[ -f f ]',0,'[[-f is for regular files. ~~ -f saadi files ke liye.]]'],['[ -z f ]',0,'[[-z tests an empty string. ~~ -z khaali string jaanchta hai.]]'],['[ f -eq d ]',0,'[[-eq compares numbers. ~~ -eq numbers compare karta hai.]]']],
 '[[d for directory. ~~ d yaani directory.]]','-d');
mc('loop','[[for i in 1 2 3 4; do [ &#36;i -eq 3 ] &amp;&amp; continue; echo -n &#36;i; done prints ~~ for i in 1 2 3 4; do [ &#36;i -eq 3 ] &amp;&amp; continue; echo -n &#36;i; done chhapta hai]]',[
 ['124',1,'[[Only 3 is skipped. ~~ Sirf 3 chhoota.]]'],['12',0,'[[That would be break. ~~ Ye break karta.]]'],['1234',0,'[[continue skips echo for 3. ~~ continue 3 par echo chhodta hai.]]'],['3',0,'[[The other rounds print. ~~ Baaki round chhapte hain.]]']],
 '[[continue or break? ~~ continue ya break?]]','124');
mc('func','[[f(){ return 5; }; x=&#36;(f); echo "&#36;x" prints ~~ f(){ return 5; }; x=&#36;(f); echo "&#36;x" chhapta hai]]',[
 ['[[an empty line ~~ khaali line]]',1,'[[f printed nothing. ~~ f ne kuch chhapa nahi.]]'],['5',0,'[[return sets the status, see &#36;?. ~~ return status set karta hai, &#36;? mein dekho.]]'],['0',0,'[[Nothing is echoed. ~~ Kuch echo nahi hua.]]'],['f',0,'[[The function is called. ~~ Function chalta hai.]]']],
 '[[&#36;( ) captures output. ~~ &#36;( ) output pakadta hai.]]','[[The 5 is the exit status, not output. ~~ 5 exit status hai, output nahi.]]');
mc('str','[[p=/home/u/notes.txt. What is &#36;{p##*/}? ~~ p=/home/u/notes.txt. &#36;{p##*/} kya hai?]]',[
 ['notes.txt',1,'[[The longest front match up to / is removed. ~~ Aage se / tak sabse lamba match hata.]]'],['home/u/notes.txt',0,'[[That is a single #. ~~ Ye ek # se hota.]]'],['/home/u',0,'[[That trims the end with %. ~~ Ye % se end kaatne par.]]'],['txt',0,'[[The pattern is */, not *. ~~ Pattern */ hai, *. nahi.]]']],
 '[[## is greedy from the front. ~~ ## aage se sabse lamba.]]','notes.txt');
mc('cron','[[Which runs a job at 11:30 pm every Sunday? ~~ Har Sunday raat 11:30 ka cron?]]',[
 ['30 23 * * 0',1,'[[Right. ~~ Sahi.]]'],['23 30 * * 0',0,'[[Minute comes first. ~~ Pehle minute.]]'],['30 11 * * 0',0,'[[11 is in the morning. ~~ 11 subah hai.]]'],['30 23 0 * *',0,'[[The third field is day of month. ~~ Teesra field mahine ka din.]]']],
 '[[minute hour day month weekday ~~ minute ghanta din mahina weekday]]','30 23 * * 0');
group('[[Trace and count ~~ Trace aur gino]]');
num('for loop','loops',[[1,10,2],[2,15,3],[1,20,4],[5,25,5]],(a,b,d)=>{let s=0;for(let i=a;i<=b;i+=d)s+=i;return{q:`<p>[[What is printed? s=0; for i in &#36;(seq ${a} ${d} ${b}); do s=&#36;((s+i)); done; echo &#36;s ~~ Kya chhapega? s=0; for i in &#36;(seq ${a} ${d} ${b}); do s=&#36;((s+i)); done; echo &#36;s]]</p>`,a:s,w:[[(a+b)*(b-a+1)/2,'[[seq has a step in the middle. ~~ seq ke beech wala number step hai.]]']],h:'[[seq first step last. ~~ seq pehla step aakhri.]]',s:`<p>${s}</p>`}});
num('while loop','loops',[[100,3],[50,2],[200,5]],(n,d)=>{let x=n,c=0;while(x>0){x=Math.floor(x/d);c++}return{q:`<p>[[x=${n}; c=0; while [ &#36;x -gt 0 ]; do x=&#36;((x/${d})); c=&#36;((c+1)); done; echo &#36;c. What is printed? ~~ x=${n}; c=0; while [ &#36;x -gt 0 ]; do x=&#36;((x/${d})); c=&#36;((c+1)); done; echo &#36;c. Kya chhapega?]]</p>`,a:c,w:[[c-1,'[[The last division, giving 0, also counts. ~~ 0 dene wala aakhri bhaag bhi ginta hai.]]']],h:'[[Write x after every round. ~~ Har round ke baad x likho.]]',s:`<p>${c}</p>`}});
num('cron count','cron',[['*/15','*'],['0','*/6'],['*/10','9-11'],['30','1,13']],(m,h)=>({q:`<p>[[How many times a day does a job with "${m} ${h} * * *" start? ~~ "${m} ${h} * * *" wala job din mein kitni baar chalta hai?]]</p>`,a:A.perDay(m,h),w:[[24,'[[Count minute matches times hour matches. ~~ Minute match guna ghante match.]]']],h:'[[Multiply matching minutes by matching hours. ~~ Match minute guna match ghante.]]',s:`<p>${A.perDay(m,h)}</p>`}));
group('[[Understand ~~ Samjho]]');
multiq('All arguments','args','[[A script gets "a b" and c. Which statements are true? ~~ Script ko "a b" aur c mile. Kya sahi hai?]]',[
 ['[[&#36;1 is a b ~~ &#36;1 a b hai]]',1],['[[for x in "&#36;@" runs twice ~~ for x in "&#36;@" do baar chalta hai]]',1],['[[for x in "&#36;*" runs once ~~ for x in "&#36;*" ek baar chalta hai]]',1],['[[&#36;# is 3 ~~ &#36;# 3 hai]]',0]],
 '[[Think of quoted @ and quoted *. ~~ Quoted @ aur quoted * socho.]]','[[Two arguments. @ keeps them, * joins them. ~~ Do arguments. @ alag, * jodta hai.]]');
mcq('case','tests','[[In case, what does *) mean? ~~ case mein *) ka matlab?]]',[
 ['[[the default branch ~~ default branch]]',1,'[[Right. ~~ Sahi.]]'],['[[multiply ~~ guna]]',0,'[[It is a pattern here. ~~ Yahan ye pattern hai.]]'],['[[end of case ~~ case ka ant]]',0,'[[esac ends it. ~~ esac khatam karta hai.]]'],['[[only a star character ~~ sirf star character]]',0,'[[An unquoted * matches anything. ~~ Bina quote * kuch bhi match karta hai.]]']],
 '[[What does * match? ~~ * kya match karta hai?]]','[[It catches everything left. ~~ Bacha hua sab pakadta hai.]]');
mcq('Scope','funcs','[[x=1; f(){ x=2; }; f; echo &#36;x prints ~~ x=1; f(){ x=2; }; f; echo &#36;x chhapta hai]]',[
 ['2',1,'[[Without local the variable is global. ~~ local ke bina variable global.]]'],['1',0,'[[That needs local x inside f. ~~ Uske liye f mein local x chahiye.]]'],['12',0,'[[One value only. ~~ Ek hi value.]]'],['[[nothing ~~ kuch nahi]]',0,'[[x is set. ~~ x set hai.]]']],
 '[[Is there a local? ~~ local hai?]]','2');
};
