const A=require('../algo.js');
module.exports=({group,num,mcq,multiq,mc})=>{
mc('cmd','[[Which command prints only the last 5 lines of log.txt? ~~ log.txt ki aakhri 5 lines kaunsi command dikhayegi?]]',[
 ['tail -n 5 log.txt',1,'[[Right. ~~ Sahi.]]'],['head -n 5 log.txt',0,'[[head gives the first lines. ~~ head shuru ki lines deta hai.]]'],['wc -l 5 log.txt',0,'[[wc counts, it does not print lines. ~~ wc sirf ginta hai.]]'],['cat -5 log.txt',0,'[[cat has no such option. ~~ cat mein aisa option nahi.]]']],
 '[[Think of the two ends of a file. ~~ File ke do sire socho.]]','[[head is the start, tail is the end. ~~ head shuruaat, tail ant.]]');
mc('path','[[You are in /home/ravi/code. Where does cd ../docs take you? ~~ Aap /home/ravi/code mein ho. cd ../docs kahan le jaayega?]]',[
 ['/home/ravi/docs',1,'[[Right: up once, then into docs. ~~ Sahi: ek upar, phir docs.]]'],['/home/ravi/code/docs',0,'[[.. goes up first. ~~ .. pehle upar jaata hai.]]'],['/home/docs',0,'[[Only one level up. ~~ Sirf ek level upar.]]'],['/docs',0,'[[The path is relative. ~~ Path relative hai.]]']],
 '[[.. is the parent. ~~ .. yaani parent.]]','[[Parent of code is ravi, then docs. ~~ code ka parent ravi, phir docs.]]');
mc('perm','[[ls -l shows -rw-r----- . What is the numeric mode? ~~ ls -l mein -rw-r----- dikhta hai. Numeric mode kya hai?]]',[
 ['640',1,'[[4+2, 4, 0. ~~ 4+2, 4, 0.]]'],['644',0,'[[Others have nothing here. ~~ Others ke paas kuch nahi.]]'],['460',0,'[[Order is owner, group, others. ~~ Kram owner, group, others.]]'],['750',0,'[[There is no x. ~~ Yahan x nahi hai.]]']],
 '[[Add 4, 2, 1 in each group of three. ~~ Har teen ke group mein 4, 2, 1 jodo.]]','[[rw- = 6, r-- = 4, --- = 0. ~~ rw- = 6, r-- = 4, --- = 0.]]');
mc('link','[[file has a hard link h and a soft link s. You run rm file. What works? ~~ file ka hard link h aur soft link s hai. rm file chalaya. Kya chalega?]]',[
 ['[[h works, s is broken ~~ h chalega, s toota]]',1,'[[Right. ~~ Sahi.]]'],['[[s works, h is broken ~~ s chalega, h toota]]',0,'[[It is the other way round. ~~ Ulta hai.]]'],['[[both work ~~ dono chalenge]]',0,'[[s stores only the path, which is gone. ~~ s mein sirf path hai, jo mit gaya.]]'],['[[both are broken ~~ dono toote]]',0,'[[The inode still has the name h. ~~ Inode ka naam h abhi bhi hai.]]']],
 '[[Which one stores a path? ~~ Path kaun rakhta hai?]]','[[rm removes one name. The data stays while a hard link remains. ~~ rm ek naam hatata hai. Hard link ho to data rehta hai.]]');
group('[[Work it out ~~ Nikalo]]');
num('umask','perms',[['022',false],['027',false],['027',true],['077',true],['002',false]],(m,d)=>({q:`<p>[[umask is ${m}. What mode does a new ${d?'directory':'file'} get? (three digits) ~~ umask ${m} hai. Nayi ${d?'directory':'file'} ka mode kya hoga? (teen digit)]]</p>`,a:+A.umask(m,d),tol:.1,w:[[+A.umask(m,!d),'[[Files start from 666, directories from 777. ~~ File 666 se, directory 777 se shuru.]]'],[+m,'[[The mask is removed, not set. ~~ Mask hataya jaata hai, lagaya nahi.]]']],h:'[[Remove the mask bits from 666 or 777. ~~ 666 ya 777 se mask ke bits hatao.]]',s:`<p>${d?'777':'666'} − ${m} → ${A.umask(m,d)}</p>`}));
num('Numeric mode','perms',[['rwxr-xr--'],['rw-rw-r--'],['rwx------'],['r-xr-x--x']],p=>({q:`<p>[[Give the numeric mode of ${p}. ~~ ${p} ka numeric mode batao.]]</p>`,a:+A.oct(p),tol:.1,w:[[+[...A.oct(p)].reverse().join(''),'[[Start with the owner. ~~ Owner se shuru karo.]]']],h:'r=4, w=2, x=1',s:`<p>${A.oct(p)}</p>`}));
group('[[Understand ~~ Samjho]]');
mcq('Hidden files','basic','[[Which shows files whose names begin with a dot? ~~ Dot se shuru naam wali files kaunsi command dikhayegi?]]',[
 ['ls -a',1,'[[Right. ~~ Sahi.]]'],['ls -l',0,'[[Long format still hides dot files. ~~ Long format bhi dot files chhupata hai.]]'],['ls -r',0,'[[That reverses the order. ~~ Ye kram ulta karta hai.]]'],['ls -d',0,'[[That lists the directory itself. ~~ Ye directory ko hi dikhata hai.]]']],
 '[[a for all. ~~ a yaani all.]]','ls -a');
mcq('Kind of command','basic','[[Which command tells whether cd is a shell builtin? ~~ cd shell builtin hai ya nahi, kaunsi command batayegi?]]',[
 ['type cd',1,'[[Right. ~~ Sahi.]]'],['which cd',0,'[[which only searches PATH for files. ~~ which sirf PATH mein files dhoondhta hai.]]'],['file cd',0,'[[file inspects a file here. ~~ file yahan ki file dekhta hai.]]'],['pwd cd',0,'[[pwd prints the current directory. ~~ pwd current directory dikhata hai.]]']],
 '[[It names the type. ~~ Ye type batata hai.]]','[[type reports builtin, alias, function or file. ~~ type builtin, alias, function ya file batata hai.]]');
multiq('Directory permissions','perms','[[A directory has mode r-- for you (no x). What can you not do? ~~ Directory par aapke liye r-- hai (x nahi). Aap kya nahi kar sakte?]]',[
 ['[[cd into it ~~ usme cd]]',1],['[[read a file inside it ~~ andar ki file padhna]]',1],['[[create a file inside it ~~ andar file banana]]',1],['[[see the names in it ~~ naam dekhna]]',0]],
 '[[r lists, x enters, w changes entries. ~~ r list, x andar, w badlaav.]]','[[Only the names can be listed. ~~ Sirf naam dikh sakte hain.]]');
mcq('Creating directories','basic','[[a does not exist. Which creates a/b/c in one step? ~~ a maujood nahi. a/b/c ek baar mein kaun banayega?]]',[
 ['mkdir -p a/b/c',1,'[[Right. ~~ Sahi.]]'],['mkdir a/b/c',0,'[[It fails without the parents. ~~ Parents ke bina fail.]]'],['touch a/b/c',0,'[[touch makes files and needs the folders. ~~ touch file banata hai, folders pehle chahiye.]]'],['cd -p a/b/c',0,'[[cd creates nothing. ~~ cd kuch nahi banata.]]']],
 '[[p for parents. ~~ p yaani parents.]]','mkdir -p');
};
