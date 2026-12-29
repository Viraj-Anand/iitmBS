const {genTAC,showTree}=require('../q.js');
module.exports=({group,num,mc})=>{
mc('expr','[[A three-address code instruction has, at most... ~~ Ek three-address code instruction mein zyada se zyada hote hain...]]',[
 ['one operator and three addresses (one result, up to two operands)',1,'Right: that is exactly what makes it "three-address".'],
 ['three operators chained together',0,'Each TAC instruction has at most one operator, not several chained together.'],
 ['no operators at all, only copies',0,'TAC does include copy instructions, but most instructions do have one operator.'],
 ['an unlimited number of operands',0,'TAC deliberately limits each instruction to at most two operands plus one result.']],
 '[[Why does a + b * c need two instructions? ~~ a + b * c ko do instructions kyun chahiye?]]','[[Because each TAC instruction allows only one operator, so b*c and the outer + need separate steps. ~~ Kyunki har TAC instruction mein sirf ek operator allowed hai, to b*c aur bahar wale + ko alag steps chahiye.]]');
group('[[Counting instructions ~~ Instructions ginna]]');
num('Instructions needed for an expression','expr',[[['+','a',['*','b','c']]],[['*',['+','a','b'],['-','c','d']]],[['+',['*','a','b'],['*','c','d']]]],tree=>{
  const {code}=genTAC(tree);
  const txt=showTree(tree);
  return{q:`[[How many TAC instructions (and therefore temporaries) does generating code for the expression ${txt} need? ~~ ${txt} expression ke liye TAC generate karne mein kitne instructions (aur isliye temporaries) chahiye?]]`,a:code.length,
  w:[],h:'[[Every internal node (every operator) of the expression tree needs exactly one instruction. ~~ Expression tree ke har internal node (har operator) ko exactly ek instruction chahiye.]]',s:`<p>${code.join('<br>')}</p>`};
});
};
