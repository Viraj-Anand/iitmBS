module.exports=({group,mcq,multiq,mc})=>{
mc('elf','[[Which hexadecimal start identifies an ELF executable file? ~~ ELF executable file kaunsi hex shuruaat se pehchaani jaati hai?]]',[
 ['7F 45 4C 46',1,'Right: 0x7F followed by the ASCII letters E, L, F.'],['25 50 44 46',0,'That spells %PDF, a PDF file.'],['89 50 4E 47',0,'That is the PNG signature.'],['50 4B 03 04',0,'That is a zip-based format, such as .docx.']],
 '[[0x45, 0x4C and 0x46 spell three letters. ~~ 0x45, 0x4C aur 0x46 teen letters hain.]]','[[They are the ASCII codes for E, L and F. ~~ Ye E, L aur F ke ASCII codes hain.]]');
group('[[exec ~~ exec]]');
mc('exec','[[When a process successfully calls exec(), what definitely stays unchanged? ~~ Process safaltapoorvak exec() bulaye to kya zaroor nahi badalta?]]',[
 ['its process id',1,'Right: exec replaces what the process runs, not its identity.'],
 ['its code and data',0,'These are exactly what exec replaces with the new program.'],
 ['its stack contents',0,'A fresh stack is set up for the new program.'],
 ['the arguments the old program had',0,'The new argv, not the old one, is what the new program receives.']],
 '[[Does exec make a new process, or change the current one? ~~ exec naya process banata hai, ya current ko badalta hai?]]','[[It changes what the current process is running; it is still the same process. ~~ Ye current process jo chala raha hai wo badalta hai; process wahi rehti hai.]]');
multiq('Running a command','exec','[[A shell reads a command from the user and needs to run it. Which statements describe how this usually works? ~~ Shell user se command padhta hai aur use chalana hai. Ye kaise hota hai, kaunse statements sahi hain?]]',[
 ['the shell calls fork() to create a child process',1],['the child calls exec() to become the requested program',1],['the shell itself calls exec() and stops being a shell',0],['the parent shell calls wait() so it can print the next prompt only after the command finishes',1]],
 '[[Why must the shell survive to show another prompt? ~~ Shell ko agla prompt dikhane ke liye zinda rehna kyun zaroori hai?]]','[[If the shell replaced itself with exec, there would be no shell left to read the next command. ~~ Agar shell khud ko exec se badal leta, to agla command padhne ke liye koi shell nahi bachta.]]');
};
