module.exports=({group,mc})=>{
mc('advanced','[[A mark-and-sweep collector reclaims an object when... ~~ Mark-and-sweep collector ek object ko kab reclaim karta hai...]]',[
 ['it cannot be reached from any root by following pointers',1,'Right: unreachable from every root means the program can never use it again, so it is safe to reclaim.'],
 ['it has not been modified recently',0,'Recency of modification has nothing to do with reachability or garbage collection.'],
 ['the programmer calls free() on it',0,'That is manual memory management; garbage collection specifically removes the need for that call.'],
 ['it is larger than a fixed size threshold',0,'Size is not the criterion; reachability from the roots is.']],
 '[[Why does unreachable mean safe to reclaim? ~~ Unreachable ka matlab reclaim karna safe kyun hai?]]','[[If no chain of pointers from any root leads to it, the program has no way left to ever access it again. ~~ Agar kisi bhi root se pointers ki koi chain usme nahi pahunchti, to program ke paas use kabhi access karne ka koi tareeka nahi bacha.]]');
mc('jit','[[A JIT compiler mainly saves work by... ~~ JIT compiler mukhya roop se kaam kaise bachata hai...]]',[
 ['only investing in expensive optimization for code that actually runs often ("hot" code)',1,'Right: profiling finds the hot code, and heavy optimization is spent where it actually pays off.'],
 ['never optimizing any code at all',0,'JIT compilers do optimize - just selectively, focusing on hot code.'],
 ['compiling the entire program before it ever runs, like a traditional compiler',0,'That describes ahead-of-time compilation, the opposite of JIT.'],
 ['skipping compilation entirely and only interpreting',0,'Pure interpretation has no compilation step at all; JIT specifically adds compilation for hot code.']],
 '[[How does it find "hot" code? ~~ "Hot" code kaise dhoondta hai?]]','[[By profiling - counting how often each piece of code actually runs while the program executes. ~~ Profiling se - ginte hue ki har code kitni baar chalta hai jab program execute hota hai.]]');
};
