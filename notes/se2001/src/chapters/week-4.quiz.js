const A=require('../algo.js');
module.exports=({group,num,mcq,multiq,mc})=>{
mc('regex','[[Which pattern matches only lines that are completely empty? ~~ Sirf poori khaali lines kaunsa pattern pakdega?]]',[
 ['^&#36;',1,'[[Right: start, then at once end. ~~ Sahi: shuru aur turant ant.]]'],['.*',0,'[[That matches every line. ~~ Ye har line pakadta hai.]]'],['^.&#36;',0,'[[That needs exactly one character. ~~ Isme theek ek character chahiye.]]'],['[^a]',0,'[[That needs some character that is not a. ~~ Isme a ke alawa koi character chahiye.]]']],
 '[[Anchor both ends. ~~ Dono sire bandho.]]','[[Nothing between ^ and &#36;. ~~ ^ aur &#36; ke beech kuch nahi.]]');
mc('ere','[[Which text does ^ab+c?&#36; match? ~~ ^ab+c?&#36; kis text se match karta hai?]]',[
 ['abbb',1,'[[One a, one or more b, c is optional. ~~ Ek a, ek ya zyada b, c optional.]]'],['ac',0,'[[At least one b is needed. ~~ Kam se kam ek b chahiye.]]'],['abcc',0,'[[At most one c. ~~ Zyada se zyada ek c.]]'],['aabc',0,'[[Only one a is allowed. ~~ Sirf ek a.]]']],
 '[[+ and ? apply to the item just before. ~~ + aur ? pichhli cheez par lagte hain.]]','abbb');
mc('find','[[Which finds regular files larger than 1 MiB below /data? ~~ /data ke neeche 1 MiB se badi files kaun dhoondhega?]]',[
 ['find /data -type f -size +1M',1,'[[Right. ~~ Sahi.]]'],['find /data -type d -size +1M',0,'[[d means directories. ~~ d matlab directory.]]'],['find /data -type f -size -1M',0,'[[Minus means smaller. ~~ Minus matlab chhoti.]]'],['grep -r 1M /data',0,'[[grep searches text, not size. ~~ grep text dhoondhta hai, size nahi.]]']],
 '[[Plus is more than. ~~ Plus matlab zyada.]]','-type f, -size +1M');
mc('vi','[[In vi, which leaves without saving the changes? ~~ vi mein bina save kiye bahar kaise?]]',[
 [':q!',1,'[[Right. ~~ Sahi.]]'],[':wq',0,'[[That saves first. ~~ Ye pehle save karta hai.]]'],[':w',0,'[[That only saves. ~~ Ye sirf save karta hai.]]'],['dd',0,'[[That deletes a line. ~~ Ye line hatata hai.]]']],
 '[[! means force. ~~ ! matlab zabardasti.]]',':q!');
mc('script','[[set.sh contains X=7. After which command does echo &#36;X in your shell print 7? ~~ set.sh mein X=7 hai. Kiske baad aapke shell mein echo &#36;X se 7 aayega?]]',[
 ['source set.sh',1,'[[It runs in this shell. ~~ Ye isi shell mein chalta hai.]]'],['./set.sh',0,'[[That runs in a child. ~~ Ye child mein chalta hai.]]'],['bash set.sh',0,'[[A new shell gets X and then ends. ~~ Naye shell ko X milta hai aur wo khatam.]]'],['cat set.sh',0,'[[That only shows the text. ~~ Ye sirf text dikhata hai.]]']],
 '[[Which one stays in this shell? ~~ Isi shell mein kaun chalta hai?]]','source');
group('[[Count matches ~~ Match gino]]');
const lines=['apple','Banana','cherry','date','elderberry','fig','grape','avocado'];
num('grep -c','regex',[['^a'],['e$'],['r{2}'],['an|ap'],['^[^a]']],p=>{const a=A.grep(lines,p).length,q=p.replace('$','&#36;');return{q:`<p>[[words.txt has one word per line: ${lines.join(', ')}. What does grep -cE '${q}' words.txt print? ~~ words.txt mein har line ek shabd: ${lines.join(', ')}. grep -cE '${q}' words.txt kya dega?]]</p>`,a,w:[[lines.length-a,'[[That is the count with -v. ~~ Ye -v wali ginti hai.]]']],h:'[[Check word by word. Case matters. ~~ Ek-ek shabd dekho. Case mayne rakhta hai.]]',s:`<p>${A.grep(lines,p).join(', ')}: ${a}</p>`}});
group('[[Understand ~~ Samjho]]');
mcq('Invert','regex','[[Which shows the lines of conf that do not start with #? ~~ conf ki wo lines jo # se shuru nahi hotin?]]',[
 ["grep -v '^#' conf",1,'[[Right. ~~ Sahi.]]'],["grep '^#' conf",0,'[[That shows the comments. ~~ Ye comments dikhata hai.]]'],["grep -c '#' conf",0,'[[That counts lines. ~~ Ye lines ginta hai.]]'],["grep '#&#36;' conf",0,'[[That finds lines ending in #. ~~ Ye # par khatam lines hain.]]']],
 '[[v inverts. ~~ v ulta karta hai.]]','grep -v');
multiq('Dots','regex','[[Which strings does the pattern a.c match somewhere inside? ~~ a.c pattern in mein se kinme milega?]]',[
 ['abc',1],['xa-cx',1],['ac',0],['abbc',0]],
 '[[The dot takes exactly one character. ~~ Dot theek ek character leta hai.]]','[[One character must sit between a and c. ~~ a aur c ke beech ek character chahiye.]]');
mcq('Backreference','ere','[[grep -E \'(..)\\1\' selects lines with ~~ grep -E \'(..)\\1\' kaunsi lines chunta hai]]',[
 ['[[a two character piece repeated at once, like haha ~~ do character ka tukda turant dobara, jaise haha]]',1,'[[Right. ~~ Sahi.]]'],['[[any four characters ~~ koi bhi chaar character]]',0,'[[\\1 must be the same text. ~~ \\1 wahi text hona chahiye.]]'],['[[two dots ~~ do dot]]',0,'[[A dot means any character here. ~~ Yahan dot koi bhi character hai.]]'],['[[the digit 1 ~~ ank 1]]',0,'[[\\1 refers to the first group. ~~ \\1 pehle group ko kehta hai.]]']],
 '[[\\1 is the text the group caught. ~~ \\1 group ka pakda text hai.]]','[[The same two characters must follow. ~~ Wahi do character dobara aane chahiye.]]');
};
