module.exports=({group,num,mc})=>{
mc('sr','[[A shift-reduce parser performs a REDUCE when... ~~ Shift-reduce parser REDUCE tab karta hai jab...]]',[
 ['the symbols on top of the stack match the right side of some production',1,'Right: those symbols are popped and replaced by the production\u2019s left-side non-terminal.'],
 ['it runs out of input tokens',0,'Running out of input just means no more shifts are possible; it does not by itself trigger a reduce.'],
 ['the stack becomes empty',0,'An empty stack with no input left is actually the success condition, not a trigger for reducing.'],
 ['it sees a + token next in the input',0,'Seeing a token next is about deciding whether to shift that token, not about reducing what is already on the stack.']],
 '[[What happens to the matched symbols on a reduce? ~~ Reduce par matched symbols ka kya hota hai?]]','[[They are popped off and replaced by the single non-terminal on the left side of that production. ~~ Wo pop ho jaate hain aur unki jagah us production ke left-side non-terminal se replace ho jaate hain.]]');
group('[[Items and closure ~~ Items aur closure]]');
num('Items added by closure','sr',[[2],[1],[3]],n=>({q:`[[The kernel item E' \u2192 \u00b7E forces the closure to add productions of E with the dot at the start. If E has ${n} productions, how many new items does this one closure step add? ~~ Kernel item E' \u2192 \u00b7E closure ko force karta hai E ke productions jodne ko, dot shuru mein. Agar E ke ${n} productions hain, to ye ek closure step kitne naye items jodta hai?]]`,a:n,
 w:[],h:'[[Closure adds one new item per production of the non-terminal right after the dot. ~~ Closure dot ke turant baad wale non-terminal ke har production ke liye ek naya item jodta hai.]]',s:`<p>One new item per production of E, so ${n} new items.</p>`}));
mc('lrtable','[[Closure adds new items to a state when the dot is... ~~ Closure state mein naye items jodta hai jab dot...]]',[
 ['immediately before a non-terminal',1,'Right: closure expands that non-terminal\u2019s own productions, with the dot at the start of each.'],
 ['immediately before a terminal',0,'A terminal right after the dot only matters for a later goto/shift, closure does not expand it.'],
 ['at the very end of the production',0,'A dot at the end means the item is ready to reduce, not to be expanded by closure.'],
 ['anywhere at all, regardless of what follows it',0,'Closure only triggers when a non-terminal is specifically the symbol right after the dot.']],
 '[[Why only before a non-terminal? ~~ Sirf non-terminal se pehle kyun?]]','[[Because only a non-terminal can itself be expanded by further productions; a terminal cannot be. ~~ Kyunki sirf non-terminal ko aur productions se expand kiya ja sakta hai; terminal nahi.]]');
};
