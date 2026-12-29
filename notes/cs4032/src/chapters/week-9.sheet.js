module.exports={mem:{local:'[[CSE reuses a repeated computation; copy propagation replaces a copy with its source; dead code removes a never-read result. ~~ CSE dohrai hui computation reuse karta hai; copy propagation copy ko uske source se replace karta hai; dead code kabhi na padhe gaye result ko hataata hai.]]'},
sheet:[['[[Local optimizations ~~ Local optimizations]]',[
['Basic block','[[no jumps inside ~~ andar koi jump nahi]]','=\\text{straight-line code}','local','local'],
['CSE','[[reuse earlier result ~~ pehle ka result reuse]]','t_2=t_1\\ (\\text{same operands})','local','local'],
['Copy propagation','[[replace copy with source ~~ copy ko source se replace]]','x=y\\Rightarrow\\text{use }y','local','local'],
['Dead code elimination','[[result never read ~~ result kabhi padha nahi]]','=\\text{delete the instruction}','local','local']]]],
mistakes:['[[Applying CSE when the operands actually changed in between the two computations - that makes them different expressions, not common ones. ~~ CSE lagana jab operands do computations ke beech badal gaye ho - ye unhe alag expressions banata hai, common nahi.]]']};
