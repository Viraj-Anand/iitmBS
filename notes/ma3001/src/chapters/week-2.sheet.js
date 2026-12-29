const mem={
 prop:'[[Implication fails only for true then false. ~~ Implication sirf sach se jhooth par fail.]]',
 equiv:'[[Implication is not p or q. ~~ Implication matlab not p or q.]]',
 inference:'[[Valid means no row has true premises and false conclusion. ~~ Valid matlab sach premises, jhooth nateeja wali row nahi.]]',
 predicate:'[[Negation swaps all and some. ~~ Negation all-some badalta.]]',
 normal:'[[DNF from true rows, CNF from false rows. ~~ DNF sach rows se, CNF jhooth rows se.]]'};
module.exports={mem,sheet:[['Logic',[
 ['Implication','[[rewrite ~~ dobara likho]]','p\\to q\\equiv\\neg p\\lor q','equiv','equiv'],
 ['Rows','[[truth table ~~ truth table]]','2^n','prop','prop'],
 ['Modus tollens','[[inference ~~ inference]]','\\neg q,p\\to q\\vdash\\neg p','inference','inference'],
 ['Quantifiers','[[negation ~~ negation]]','\\neg\\forall xP\\equiv\\exists x\\neg P','predicate','predicate'],
 ['Normal forms','[[DNF, CNF ~~ DNF, CNF]]','=OR of ANDs, AND of ORs','normal','normal']]]],
mistakes:['[[Treating the converse as equivalent. ~~ Converse ko barabar maanna.]]','[[Swapping quantifier order. ~~ Quantifier ka kram badalna.]]','[[Writing CNF clauses from true rows. ~~ Sach rows se CNF likhna.]]']};
