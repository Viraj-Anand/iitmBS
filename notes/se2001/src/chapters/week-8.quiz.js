const A=require('../algo.js');
module.exports=({group,num,mcq,multiq,mc})=>{
mc('raid','[[The main aim of disk mirroring is ~~ Disk mirroring ka mukhya maqsad]]',[
 ['[[to keep working when a disk fails ~~ disk fail hone par bhi chalte rehna]]',1,'[[Right: a full copy exists. ~~ Sahi: poori copy maujood hai.]]'],['[[to add up capacity ~~ jagah jodna]]',0,'[[Mirroring halves or more the capacity. ~~ Mirroring jagah aadhi ya kam karta hai.]]'],['[[to compress data ~~ data compress]]',0,'[[Nothing is compressed. ~~ Kuch compress nahi.]]'],['[[to replace backups ~~ backup ki jagah lena]]',0,'[[Deletes are mirrored too. ~~ Delete bhi mirror hota hai.]]']],
 '[[What does a second copy protect from? ~~ Doosri copy kis se bachati hai?]]','[[Redundancy. ~~ Redundancy.]]');
mc('git','[[git status lists app.py as staged and README.md as not staged. What does git commit -m "x" save? ~~ git status mein app.py staged, README.md staged nahi. git commit -m "x" kya save karega?]]',[
 ['[[only app.py ~~ sirf app.py]]',1,'[[Right. ~~ Sahi.]]'],['[[both files ~~ dono]]',0,'[[Unstaged changes stay out. ~~ Unstaged badlaav bahar rehte hain.]]'],['[[only README.md ~~ sirf README.md]]',0,'[[It is not staged. ~~ Wo staged nahi.]]'],['[[nothing ~~ kuch nahi]]',0,'[[There is a staged change. ~~ Staged badlaav hai.]]']],
 '[[Commit takes the index. ~~ Commit index leta hai.]]','app.py');
mc('branch','[[main has no new commits since feature began. git merge feature on main will ~~ feature banne ke baad main par koi commit nahi. main par git merge feature]]',[
 ['[[fast-forward ~~ fast-forward karega]]',1,'[[The main pointer just moves. ~~ Bas main ka pointer aage.]]'],['[[always create a conflict ~~ hamesha conflict]]',0,'[[Nothing competes. ~~ Koi takraav nahi.]]'],['[[delete feature ~~ feature mita dega]]',0,'[[Merging keeps the branch. ~~ Merge branch rakhta hai.]]'],['[[change nothing ~~ kuch nahi badlega]]',0,'[[main gets the commits. ~~ main ko commits milte hain.]]']],
 '[[Can the pointer simply move? ~~ Pointer seedha aage ja sakta hai?]]','[[Fast-forward. ~~ Fast-forward.]]');
mc('collab','[[Which downloads new commits but does not change your branch? ~~ Naye commits laaye par aapki branch na badle?]]',[
 ['git fetch',1,'[[Right. ~~ Sahi.]]'],['git pull',0,'[[pull also merges. ~~ pull merge bhi karta hai.]]'],['git push',0,'[[push uploads. ~~ push upload karta hai.]]'],['git init',0,'[[That creates a repository. ~~ Ye repository banata hai.]]']],
 '[[pull is two steps. ~~ pull do kadam hai.]]','git fetch');
group('[[Capacity ~~ Kshamta]]');
num('RAID capacity','raid',[[5,4,2],[6,6,4],[0,3,4],[10,8,2],[1,2,8]],(l,n,s)=>({q:`<p>[[${n} disks of ${s} TB each in RAID ${l}. What is the usable capacity in TB? ~~ ${s} TB ki ${n} disks RAID ${l} mein. Kaam ki jagah kitne TB?]]</p>`,a:A.raid(l,n,s),w:[[n*s,'[[Copies or parity take some space. ~~ Copy ya parity jagah leti hai.]]']],h:'[[How many disks of data remain after copies or parity? ~~ Copy ya parity ke baad kitni data disks?]]',s:`<p>${A.raid(l,n,s)} TB</p>`}));
group('[[Understand ~~ Samjho]]');
mcq('Undo safely','git','[[A bad commit is already pushed and shared. The safe way to undo it is ~~ Kharab commit push ho chuka. Surakshit undo?]]',[
 ['git revert',1,'[[It adds a commit that reverses the change. ~~ Ulta karne wala naya commit jodta hai.]]'],['git reset --hard',0,'[[That rewrites your history and loses work. ~~ History badalta aur kaam khota hai.]]'],['git init',0,'[[That does not undo. ~~ Ye undo nahi karta.]]'],['git stash',0,'[[Stash is for uncommitted work. ~~ Stash bina commit wale kaam ke liye.]]']],
 '[[Do not rewrite shared history. ~~ Saajhi history mat badlo.]]','git revert');
multiq('Merge conflicts','branch','[[Which steps resolve a merge conflict? ~~ Merge conflict suljhane ke kadam?]]',[
 ['[[edit the file and remove the markers ~~ file theek karo, markers hatao]]',1],['[[git add the file ~~ file ko git add]]',1],['[[commit the result ~~ result commit karo]]',1],['[[delete the repository ~~ repository mita do]]',0]],
 '[[Fix, stage, commit. ~~ Theek, stage, commit.]]','[[Then the merge is complete. ~~ Phir merge poora.]]');
};
