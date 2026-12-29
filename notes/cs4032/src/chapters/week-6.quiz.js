module.exports=({group,num,mc})=>{
mc('scope','[[Resolving a name means searching... ~~ Naam resolve karne ka matlab hai search karna...]]',[
 ['the innermost enclosing scope first, then outward until a declaration is found',1,'Right: the first (innermost) declaration found wins, which is exactly what shadowing means.'],
 ['the outermost scope first, then inward',0,'That is backwards - the innermost declaration is the one that applies.'],
 ['every scope in the whole program, picking the most recent declaration in source order',0,'Scope is about nesting structure, not just which line came later in the file.'],
 ['only the scope where the function is called from',0,'That describes dynamic scoping; most languages (and this course) use lexical/static scoping, based on nesting in the source.']],
 '[[What does shadowing mean here? ~~ Yahan shadowing ka matlab kya hai?]]','[[An inner declaration of the same name temporarily hides the outer one, inside its own block. ~~ Ek hi naam ki inner declaration apne block ke andar outer ko temporarily chhupati hai.]]');
group('[[Activation records in practice ~~ Activation records practice mein]]');
num('Activation records on the stack','activation',[[4],[6],[3]],n=>({q:`[[A recursive function calls itself until it is ${n} calls deep (including the first call), then starts returning. At the deepest point, how many activation records are on the stack? ~~ Ek recursive function khud ko call karta hai jab tak ${n} calls deep na ho jaaye (pehli call samet), phir return hona shuru karta hai. Sabse gehre point par, stack par kitne activation records hote hain?]]`,a:n,
 w:[[n-1,'That misses the very first call\u2019s own frame - it also stays on the stack until it returns.']],h:'[[Every call, including the first, pushes its own frame and keeps it until that call returns. ~~ Har call, pehli bhi, apna frame push karta hai aur use rakhta hai jab tak wo call return na ho.]]',s:`<p>${n} calls deep means ${n} frames on the stack at that point.</p>`}));
};
