module.exports=({group,num,mc})=>{
mc('backpatch','[[Backpatching leaves a jump\'s target blank at first because... ~~ Backpatching jump ka target pehle khaali chhodta hai kyunki...]]',[
 ['the target instruction has not been generated yet in this single left-to-right pass',1,'Right: the real address becomes known only once code generation reaches that point.'],
 ['the compiler does not know how to compute jump targets',0,'It knows exactly how - it just needs the target to exist first, which single-pass generation cannot guarantee immediately.'],
 ['jump targets are always the same, fixed address',0,'Jump targets vary per statement; they are simply unknown until later in the pass.'],
 ['it saves memory compared to always knowing the target',0,'The reason is ordering (target not generated yet), not memory savings.']],
 '[[What gets remembered instead of the real address? ~~ Asli address ki jagah kya yaad rakha jaata hai?]]','[[The jump instruction\'s own position, in a list, so it can be filled in later. ~~ Jump instruction ki apni position, ek list mein, taaki baad mein bhari ja sake.]]');
group('[[Short-circuit lists ~~ Short-circuit lists]]');
mc('shortcircuit','[[For B1 && B2, if B1 turns out false at runtime, the overall expression is... ~~ B1 && B2 ke liye, agar B1 runtime par false nikle, to poora expression...]]',[
 ['immediately false, without ever evaluating B2',1,'Right: this is exactly short-circuiting, and why B1\'s falselist becomes part of the result\'s falselist.'],
 ['still evaluated by checking B2 as well',0,'&& short-circuits: once B1 is false, B2 is never evaluated.'],
 ['true, since && skips to the next operand',0,'Skipping B2 when B1 is false makes the result false, not true.'],
 ['a compile-time error',0,'Short-circuiting is a normal runtime behavior, not an error.']],
 '[[What happens to B1\'s truelist? ~~ B1 ki truelist ka kya hota hai?]]','[[It gets backpatched to jump into B2\'s code, since B2 must still be evaluated when B1 is true. ~~ Ye backpatch hoti hai B2 ke code mein jump karne ke liye, kyunki B1 true hone par B2 evaluate karna hi hai.]]');
};
