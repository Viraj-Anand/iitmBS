module.exports=({group,num,mc})=>{
mc('local','[[Common subexpression elimination applies when... ~~ Common subexpression elimination tab lagta hai jab...]]',[
 ['the same expression was already computed earlier, with its operands unchanged since then',1,'Right: then the later computation can just reuse the earlier temporary instead of recomputing.'],
 ['two different expressions happen to produce the same value at runtime',0,'CSE is about syntactically repeating the same expression with unchanged operands, not about values coincidentally matching.'],
 ['a variable is copied from another variable',0,'That describes copy propagation, not CSE.'],
 ['a computed value is never used again',0,'That describes dead code elimination, not CSE.']],
 '[[Why must the operands be unchanged in between? ~~ Operands beech mein kyun nahi badalne chahiye?]]','[[If an operand changed, the second computation would give a different result, so it would not truly be the same expression. ~~ Agar operand badal gaya, to doosri computation alag result degi, to ye asal mein same expression nahi hoga.]]');
group('[[Optimization chains ~~ Optimization chains]]');
num('Instructions remaining after optimization','local',[[['t1 = b*c','t2 = b*c','x = t2'],1],[['t1 = a+b','y = t1','z = y+1'],1],[['t1 = a*a','t2 = a*a','t3 = a*a'],2]],(block,removable)=>({q:`[[Starting with these ${block.length} TAC instructions: ${block.join('; ')} - after fully applying CSE, copy propagation and dead code elimination (in whichever order helps), how many instructions remain? ~~ Ye ${block.length} TAC instructions se shuru: ${block.join('; ')} - CSE, copy propagation aur dead code elimination poori tarah lagane ke baad (jo order madad kare), kitne instructions bachte hain?]]`,a:block.length-removable,
 w:[[block.length,'At least one instruction becomes fully redundant once you chain the optimizations together.']],h:'[[Eliminate a repeated computation or copy first, then see what becomes dead as a result. ~~ Pehle dohrai hui computation ya copy hatao, phir dekho isse kya dead ban jaata hai.]]',s:`<p>${removable} instruction(s) become removable, leaving ${block.length-removable}.</p>`}));
};
