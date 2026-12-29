module.exports=({group,num,mc})=>{
mc('phase','[[A program uses a variable that was never declared. Which phase first reports this? ~~ Ek program aise variable use karta hai jo kabhi declare nahi hua. Kaunsa phase ise pehle report karta hai?]]',[
 ['semantic analysis',1,'Right: the tokens and grammar are both fine; this is a meaning (binding) error.'],
 ['lexical analysis',0,'The variable name is a perfectly valid token by itself.'],
 ['syntax analysis',0,'The statement using the variable still fits the grammar\u2019s shape.'],
 ['code generation',0,'This would be caught long before code generation, during semantic analysis.']],
 '[[Is an undeclared name a grammar problem? ~~ Undeclared naam grammar ki problem hai?]]','[[No - the sentence shape is fine, only its meaning (what the name refers to) is wrong. ~~ Nahi - sentence ka shape theek hai, sirf uska meaning (naam kis cheez ko refer karta hai) galat hai.]]');
group('[[Counting the work ~~ Kaam ginna]]');
num('Backends needed, direct vs via IR','ir',[[3,4],[5,2],[4,4]],(M,N)=>({q:`[[With ${M} source languages and ${N} target machines, how many separate backends would direct translation need (without an IR)? ~~ ${M} source languages aur ${N} target machines ke saath, direct translation (IR ke bina) ko kitne alag backends chahiye honge?]]`,a:M*N,
 w:[[M+N,'That is the IR route\u2019s total work (front ends + back ends), not direct translation\u2019s.']],h:'[[Every source language would need its own path to every target machine. ~~ Har source language ko har target machine tak apna alag raasta chahiye hoga.]]',s:`<p>Direct translation needs M\u00d7N = ${M}\u00d7${N} = ${M*N} backends.</p>`}));
};
