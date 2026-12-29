module.exports=({group,num,mcq,multiq,mc})=>{
mc('var','[[You run a=10, then bash, then echo &#36;a in the new shell. What prints? ~~ a=10, phir bash, phir naye shell mein echo &#36;a. Kya chhapega?]]',[
 ['[[an empty line ~~ khaali line]]',1,'[[Right: a was not exported. ~~ Sahi: a export nahi hua.]]'],['10',0,'[[Only exported variables reach a child. ~~ Child ko sirf exported variables milte hain.]]'],['a',0,'[[The &#36; asks for the value. ~~ &#36; value maangta hai.]]'],['[[an error ~~ error]]',0,'[[An unset variable expands to nothing. ~~ Unset variable khaali expand hota hai.]]']],
 '[[Was it exported? ~~ Export hua tha?]]','[[Without export the child never sees a. ~~ export ke bina child ko a nahi dikhta.]]');
mc('quote','[[x=3. What does echo \'&#36;x\' "&#36;x" print? ~~ x=3. echo \'&#36;x\' "&#36;x" kya chhapega?]]',[
 ['&#36;x 3',1,'[[Right. ~~ Sahi.]]'],['3 3',0,'[[Single quotes do not expand. ~~ Single quote expand nahi karta.]]'],['&#36;x &#36;x',0,'[[Double quotes do expand. ~~ Double quote expand karta hai.]]'],['3 &#36;x',0,'[[Check which quote is first. ~~ Dekho pehle kaunsa quote hai.]]']],
 '[[Treat each quoted word on its own. ~~ Har quoted word alag dekho.]]','[[First literal, second expanded. ~~ Pehla literal, doosra expanded.]]');
mc('special','[[ls /nofile fails. What does echo &#36;? then print? ~~ ls /nofile fail hua. echo &#36;? kya chhapega?]]',[
 ['[[a number other than 0 ~~ 0 ke alawa koi number]]',1,'[[Right. ~~ Sahi.]]'],['0',0,'[[0 means success. ~~ 0 matlab safal.]]'],['[[the PID of ls ~~ ls ka PID]]',0,'[[That is not what ? holds. ~~ ? mein ye nahi hota.]]'],['[[the error message ~~ error message]]',0,'[[? holds a status number. ~~ ? mein status number hota hai.]]']],
 '[[? is the exit status. ~~ ? yaani exit status.]]','[[Failure gives a nonzero status. ~~ Fail hone par status 0 nahi hota.]]');
mc('proc','[[v=1; (v=2); echo &#36;v prints ~~ v=1; (v=2); echo &#36;v chhapta hai]]',[
 ['1',1,'[[The change stayed in the subshell. ~~ Badlaav subshell mein hi raha.]]'],['2',0,'[[Brackets start a subshell. ~~ Bracket subshell banata hai.]]'],['12',0,'[[Only one value is printed. ~~ Ek hi value chhapti hai.]]'],['[[nothing ~~ kuch nahi]]',0,'[[v is still set here. ~~ v yahan set hai.]]']],
 '[[Round brackets or curly? ~~ Gol bracket ya curly?]]','[[( ) runs in a child, so v stays 1. ~~ ( ) child mein chalta hai, v 1 hi rahega.]]');
mc('sig','[[Which signal cannot be caught or ignored? ~~ Kaunsa signal pakda ya ignore nahi ho sakta?]]',[
 ['SIGKILL',1,'[[Right, signal 9. ~~ Sahi, signal 9.]]'],['SIGTERM',0,'[[A program may handle TERM. ~~ TERM ko program sambhal sakta hai.]]'],['SIGINT',0,'[[Ctrl+C can be trapped. ~~ Ctrl+C trap ho sakta hai.]]'],['SIGHUP',0,'[[HUP can be ignored, as nohup does. ~~ HUP ignore ho sakta hai, jaise nohup.]]']],
 '[[Think of kill -9. ~~ kill -9 socho.]]','[[The kernel ends the process itself. ~~ Kernel khud process khatam karta hai.]]');
group('[[Work it out ~~ Nikalo]]');
num('Integer arithmetic','quotes',[[17,5,2],[29,4,3],[50,8,7],[23,6,5]],(a,b,c)=>({q:`<p>[[What does echo &#36;(( ${a} / ${b} + ${a} % ${b} * ${c} )) print? ~~ echo &#36;(( ${a} / ${b} + ${a} % ${b} * ${c} )) kya chhapega?]]</p>`,a:Math.floor(a/b)+a%b*c,w:[[a/b+a%b*c,'[[Bash division drops the fraction. ~~ Bash bhaag mein fraction girata hai.]]'],[(Math.floor(a/b)+a%b)*c,'[[% and * come before +. ~~ % aur * pehle, + baad mein.]]']],h:'[[/ % * first, left to right. ~~ Pehle / % *, baayein se daayein.]]',s:`<p>${Math.floor(a/b)} + ${a%b} * ${c} = ${Math.floor(a/b)+a%b*c}</p>`}));
num('Sleep and background','jobs',[[10,100],[5,60],[20,30]],(f,g)=>({q:`<p>[[You enter: sleep ${g} &amp;  then  sleep ${f}  then  echo Done. About how many seconds until Done appears? ~~ Aap likhte ho: sleep ${g} &amp;  phir  sleep ${f}  phir  echo Done. Done kitne second baad dikhega?]]</p>`,a:f,w:[[f+g,'[[The background job does not make the shell wait. ~~ Background job shell ko nahi rokti.]]'],[g,'[[That one runs behind. ~~ Wo peeche chal rahi hai.]]']],h:'[[Which one is in the foreground? ~~ Foreground mein kaunsi hai?]]',s:`<p>${f}</p>`}));
group('[[Understand ~~ Samjho]]');
mcq('PATH','vars','[[PATH is used to ~~ PATH ka kaam]]',[
 ['[[find the program for a command name ~~ command naam ke liye program dhoondhna]]',1,'[[Right. ~~ Sahi.]]'],['[[store the current directory ~~ current directory rakhna]]',0,'[[That is PWD. ~~ Wo PWD hai.]]'],['[[store your home directory ~~ home directory rakhna]]',0,'[[That is HOME. ~~ Wo HOME hai.]]'],['[[set the prompt ~~ prompt set karna]]',0,'[[That is PS1. ~~ Wo PS1 hai.]]']],
 '[[Why can you type ls without /bin? ~~ /bin ke bina ls kyun chalta hai?]]','[[The shell searches PATH folders in order. ~~ Shell PATH ke folders kram se dhoondhta hai.]]');
mcq('Resume a job','jobs','[[You pressed Ctrl+Z on a long copy. How do you let it continue and keep the prompt? ~~ Lambe copy par Ctrl+Z daba diya. Prompt bachate hue use kaise chalayein?]]',[
 ['bg',1,'[[Right. ~~ Sahi.]]'],['fg',0,'[[fg takes the terminal again. ~~ fg terminal wapas le leta hai.]]'],['kill',0,'[[That ends it. ~~ Ye use khatam karta hai.]]'],['jobs',0,'[[That only lists. ~~ Ye sirf list karta hai.]]']],
 '[[bg or fg? ~~ bg ya fg?]]','bg');
multiq('Environment','vars','[[Which statements about export are true? ~~ export ke baare mein kya sahi hai?]]',[
 ['[[child shells see the variable ~~ child shells ko variable dikhta hai]]',1],['[[printenv lists it ~~ printenv mein aata hai]]',1],['[[a child can change the parent value ~~ child parent ki value badal sakta hai]]',0],['[[it is saved after the terminal closes ~~ terminal band hone ke baad bhi rehta hai]]',0]],
 '[[Copies go down only. ~~ Copy sirf neeche jaati hai.]]','[[To keep a setting, put it in ~/.bashrc. ~~ Setting bachane ke liye ~/.bashrc mein likho.]]');
};
