module.exports=({group,num,mcq,multiq,mc})=>{
mc('sed','[[f has 5 lines. What does sed -n \'2,4p\' f print? ~~ f mein 5 lines. sed -n \'2,4p\' f kya chhapega?]]',[
 ['[[lines 2, 3 and 4 ~~ lines 2, 3, 4]]',1,'[[Right. ~~ Sahi.]]'],['[[all lines, 2 to 4 twice ~~ saari, 2 se 4 do baar]]',0,'[[That happens without -n. ~~ -n ke bina aisa hota.]]'],['[[lines 1 and 5 ~~ lines 1 aur 5]]',0,'[[That is 2,4d. ~~ Ye 2,4d hai.]]'],['[[lines 2 and 4 only ~~ sirf 2 aur 4]]',0,'[[A comma means a range. ~~ Comma matlab range.]]']],
 '[[-n stops automatic printing. ~~ -n auto print rokta hai.]]','2, 3, 4');
mc('sub','[[echo "aaa bbb aaa" | sed \'s/aaa/x/\' prints ~~ echo "aaa bbb aaa" | sed \'s/aaa/x/\' chhapta hai]]',[
 ['x bbb aaa',1,'[[Only the first match. ~~ Sirf pehla match.]]'],['x bbb x',0,'[[That needs the g flag. ~~ Iske liye g flag chahiye.]]'],['aaa bbb x',0,'[[The first match is changed. ~~ Pehla match badalta hai.]]'],['x x x',0,'[[bbb does not match. ~~ bbb match nahi karta.]]']],
 '[[Is there a g? ~~ g hai?]]','x bbb aaa');
mc('awk','[[For the line "a b c d", what does awk \'{print NF, &#36;NF}\' give? ~~ Line "a b c d" par awk \'{print NF, &#36;NF}\' kya dega?]]',[
 ['4 d',1,'[[Count, then the last field. ~~ Ginti, phir aakhri field.]]'],['d 4',0,'[[The order follows the print list. ~~ Kram print list ka.]]'],['1 d',0,'[[1 would be NR. ~~ 1 to NR hota.]]'],['4 a b c d',0,'[[&#36;NF is one field. ~~ &#36;NF ek field hai.]]']],
 '[[NF is a number; &#36;NF is a field. ~~ NF number; &#36;NF field.]]','4 d');
mc('prog','[[When does the BEGIN block run? ~~ BEGIN block kab chalta hai?]]',[
 ['[[once, before the first line is read ~~ ek baar, pehli line padhne se pehle]]',1,'[[Right. ~~ Sahi.]]'],['[[before every line ~~ har line se pehle]]',0,'[[That is a rule with no pattern. ~~ Wo bina pattern wala rule hai.]]'],['[[after the last line ~~ aakhri line ke baad]]',0,'[[That is END. ~~ Wo END hai.]]'],['[[only if the file is empty ~~ sirf khaali file par]]',0,'[[It always runs. ~~ Ye hamesha chalta hai.]]']],
 '[[The name says it. ~~ Naam hi batata hai.]]','[[Used to set FS or print a header. ~~ FS set karne ya header ke liye.]]');
group('[[Work it out ~~ Nikalo]]');
num('awk sum with a condition','awkprog',[[[12,45,30,8],10],[[5,25,15,40],14],[[60,20,35,10],30]],(v,t)=>{const a=v.filter(x=>x>t).reduce((p,q)=>p+q,0);return{q:`<p>[[n.txt has the numbers ${v.join(', ')}, one per line. What does awk '&#36;1&gt;${t} {s+=&#36;1} END {print s}' n.txt print? ~~ n.txt mein ${v.join(', ')} har line ek. awk '&#36;1&gt;${t} {s+=&#36;1} END {print s}' n.txt kya dega?]]</p>`,a,w:[[v.reduce((p,q)=>p+q,0),'[[Only lines passing the pattern are added. ~~ Sirf pattern wali lines judti hain.]]']],h:'[[Filter first, then add. ~~ Pehle chhano, phir jodo.]]',s:`<p>${v.filter(x=>x>t).join(' + ')} = ${a}</p>`}});
num('sed line count','sed',[[20,3,7],[50,10,19],[12,1,4]],(n,a,b)=>({q:`<p>[[A file has ${n} lines. How many lines does sed '${a},${b}d' print? ~~ File mein ${n} lines. sed '${a},${b}d' kitni lines chhapega?]]</p>`,a:n-(b-a+1),w:[[n-(b-a),'[[The range includes both ends. ~~ Range mein dono sire.]]'],[b-a+1,'[[d removes these; the others print. ~~ d inhe hatata hai; baaki chhapti hain.]]']],h:'[[Count the deleted lines. ~~ Hataayi lines gino.]]',s:`<p>${n} − ${b-a+1} = ${n-(b-a+1)}</p>`}));
group('[[Understand ~~ Samjho]]');
mcq('Field separator','awk','[[Which prints the second column of a comma separated file? ~~ Comma wali file ka doosra column kaun dega?]]',[
 ["awk -F, '{print &#36;2}' f",1,'[[Right. ~~ Sahi.]]'],["awk '{print &#36;2}' f",0,'[[The default splits on blanks. ~~ Default blank par todta hai.]]'],["awk -F, '{print 2}' f",0,'[[That prints the digit 2. ~~ Ye ank 2 chhapta hai.]]'],["awk -F, 'NR==2' f",0,'[[That prints the second line. ~~ Ye doosri line hai.]]']],
 '[[-F sets the separator. ~~ -F separator set karta hai.]]','-F,');
mcq('Ampersand','subst','[[echo "id 42" | sed \'s/[0-9][0-9]*/[&amp;]/\' prints ~~ echo "id 42" | sed \'s/[0-9][0-9]*/[&amp;]/\' chhapta hai]]',[
 ['id [42]',1,'[[&amp; stands for the match. ~~ &amp; match ki jagah hai.]]'],['id [&amp;]',0,'[[&amp; is special in the replacement. ~~ Replacement mein &amp; special hai.]]'],['[id] 42',0,'[[Only the digits match. ~~ Sirf digits match.]]'],['id [4]2',0,'[[* takes all the digits. ~~ * saare digits leta hai.]]']],
 '[[What did the pattern catch? ~~ Pattern ne kya pakda?]]','id [42]');
multiq('sed facts','sed','[[Which statements about sed are true? ~~ sed ke baare mein kya sahi hai?]]',[
 ['[[-i edits the file itself ~~ -i file ko hi badalta hai]]',1],['[[&#36; as an address means the last line ~~ address &#36; matlab aakhri line]]',1],['[[without -i the file is unchanged ~~ -i ke bina file nahi badalti]]',1],['[[d prints the deleted lines ~~ d hatai lines chhapta hai]]',0]],
 '[[Think of the pattern space. ~~ Pattern space socho.]]','[[d throws the line away without printing. ~~ d line bina chhape phenk deta hai.]]');
};
