module.exports=({group,num,mcq,multiq,mc})=>{
mc('make','[[In a Makefile rule, what is &#36;@? ~~ Makefile rule mein &#36;@ kya hai?]]',[
 ['[[the target name ~~ target ka naam]]',1,'[[Right. ~~ Sahi.]]'],['[[the first prerequisite ~~ pehli prerequisite]]',0,'[[That is &#36;&lt; . ~~ Wo &#36;&lt; hai.]]'],['[[all prerequisites ~~ saari prerequisites]]',0,'[[That is &#36;^. ~~ Wo &#36;^ hai.]]'],['[[all script arguments ~~ script ke saare arguments]]',0,'[[That is the shell meaning, not make. ~~ Wo shell ka matlab hai, make ka nahi.]]']],
 '[[@ is aimed at the target. ~~ @ nishana yaani target.]]','[[The target. ~~ Target.]]');
mc('tar','[[Which lists the contents of a.tar.gz without extracting? ~~ Bina nikale a.tar.gz ki list kaun dega?]]',[
 ['tar -tzf a.tar.gz',1,'[[Right. ~~ Sahi.]]'],['tar -xzf a.tar.gz',0,'[[x extracts. ~~ x nikalta hai.]]'],['tar -czf a.tar.gz',0,'[[c creates and would overwrite. ~~ c banata hai, purana mit sakta hai.]]'],['gzip a.tar.gz',0,'[[gzip compresses a file. ~~ gzip compress karta hai.]]']],
 '[[t for table of contents. ~~ t yaani soochi.]]','-tzf');
mc('net','[[Which port does HTTPS use by default? ~~ HTTPS ka default port?]]',[
 ['443',1,'[[Right. ~~ Sahi.]]'],['80',0,'[[80 is plain HTTP. ~~ 80 saada HTTP hai.]]'],['22',0,'[[22 is SSH. ~~ 22 SSH hai.]]'],['53',0,'[[53 is DNS. ~~ 53 DNS hai.]]']],
 '[[The secure web port. ~~ Surakshit web port.]]','443');
mc('ssh','[[For key login, which file goes on the server? ~~ Key login ke liye server par kya jaata hai?]]',[
 ['[[the public key, into authorized_keys ~~ public key, authorized_keys mein]]',1,'[[Right. ~~ Sahi.]]'],['[[the private key ~~ private key]]',0,'[[It must stay with you. ~~ Wo aapke paas rahe.]]'],['[[both keys ~~ dono keys]]',0,'[[Never send the private key. ~~ Private key kabhi mat bhejo.]]'],['[[your password file ~~ password file]]',0,'[[Key login needs no password file. ~~ Key login mein password file nahi.]]']],
 '[[Which one is safe to share? ~~ Kaunsi share karna surakshit?]]','[[The public key. ~~ Public key.]]');
mc('diag','[[Which shows free space on each mounted file system? ~~ Har mounted file system ki khaali jagah?]]',[
 ['df -h',1,'[[Right. ~~ Sahi.]]'],['du -sh',0,'[[du adds up a folder. ~~ du folder jodta hai.]]'],['free -h',0,'[[free is about memory. ~~ free memory ke liye.]]'],['ps -ef',0,'[[ps lists processes. ~~ ps processes dikhata hai.]]']],
 '[[d for disk, f for free. ~~ d disk, f free.]]','df');
mc('log','[[Which follows new lines as they are written to app.log? ~~ app.log mein aati nayi lines live kaun dikhayega?]]',[
 ['tail -f app.log',1,'[[Right. ~~ Sahi.]]'],['head -f app.log',0,'[[head shows the start. ~~ head shuruaat dikhata hai.]]'],['cat app.log',0,'[[cat stops at the current end. ~~ cat abhi ke ant par ruk jaata hai.]]'],['wc -l app.log',0,'[[That counts lines. ~~ Ye ginta hai.]]']],
 '[[f for follow. ~~ f yaani follow.]]','tail -f');
group('[[Work it out ~~ Nikalo]]');
num('Addresses in a subnet','network',[[24],[28],[26],[30]],p=>({q:`<p>[[How many IPv4 addresses are in a /${p} network? ~~ /${p} network mein kitne IPv4 address?]]</p>`,a:2**(32-p),w:[[2**p,'[[Use the bits left over: 32 minus the prefix. ~~ Bache bit lo: 32 minus prefix.]]']],h:'2^(32 − p)',s:`<p>2^${32-p} = ${2**(32-p)}</p>`}));
num('Count in a log','logs',[[[200,404,200,500,404,404]],[[404,200,200,200,404]],[[500,200,404,200,200,404,404,404]]],v=>({q:`<p>[[The status column of a log reads ${v.join(', ')}. How many lines does grep -c 404 report, if 404 appears nowhere else? ~~ Log ka status column ${v.join(', ')} hai. 404 aur kahin nahi, to grep -c 404 kitna batayega?]]</p>`,a:v.filter(x=>x===404).length,w:[[v.length,'[[Only matching lines are counted. ~~ Sirf match wali lines.]]']],h:'[[Count the 404s. ~~ 404 gino.]]',s:`<p>${v.filter(x=>x===404).length}</p>`}));
group('[[Understand ~~ Samjho]]');
mcq('DNS','network','[[What does DNS do? ~~ DNS kya karta hai?]]',[
 ['[[maps names to IP addresses ~~ naam ko IP address se jodta hai]]',1,'[[Right. ~~ Sahi.]]'],['[[encrypts web pages ~~ web page encrypt]]',0,'[[That is TLS. ~~ Wo TLS hai.]]'],['[[copies files ~~ files copy]]',0,'[[That is scp or rsync. ~~ Wo scp ya rsync.]]'],['[[compresses traffic ~~ traffic compress]]',0,'[[No. ~~ Nahi.]]']],
 '[[Think of a phone book. ~~ Phone book socho.]]','[[Name to address. ~~ Naam se address.]]');
multiq('Make rules','make','[[Which are true about make? ~~ make ke baare mein kya sahi hai?]]',[
 ['[[recipe lines begin with a tab ~~ recipe lines tab se shuru]]',1],['[[a target newer than its prerequisites is not rebuilt ~~ prerequisites se naya target dobara nahi banta]]',1],['[[plain make builds the first target ~~ sirf make pehla target banata hai]]',1],['[[every target is always rebuilt ~~ har target hamesha banta hai]]',0]],
 '[[make compares times. ~~ make time compare karta hai.]]','[[Only out of date targets are built. ~~ Sirf purane targets bante hain.]]');
};
