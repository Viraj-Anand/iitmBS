const mem={
 relations:'[[Look for one pair that breaks it. ~~ Ek jodi dhoondo jo tode.]]',
 matrix:'[[Row first, column second. First R, then S. ~~ Pehle row, phir column. Pehle R, phir S.]]',
 closure:'[[Add only what is needed, until nothing is missing. ~~ Sirf zaroori jodo, jab tak kuch baaki na rahe.]]',
 warshall:'[[A 1 in column k: take over row k. ~~ Column k mein 1: row k le lo.]]'};
module.exports={mem,sheet:[['[[Relations ~~ Relations]]',[
 ['All','n elements','2^{n^2}','relations','relations'],
 ['Reflexive','n elements','2^{n(n-1)}','relations','relations'],
 ['Symmetric','n elements','2^{n(n+1)/2}','relations','relations'],
 ['Antisymmetric','n elements','2^n\\,3^{n(n-1)/2}','relations','relations'],
 ['Composition','[[first R ~~ pehle R]]','M_{S\\circ R}=M_R\\odot M_S','matrix','matrix'],
 ['Transitive closure','[[all walks ~~ saare walks]]','R\\cup R^2\\cup\\dots\\cup R^n','closure','closure'],
 ['Warshall','step k','w_{ij}\\lor(w_{ik}\\land w_{kj})','warshall','warshall']]]],
mistakes:['[[Calling a relation not transitive without an example. ~~ Bina example relation ko not transitive kehna.]]','[[Stopping the closure after one round. ~~ Ek round ke baad closure rok dena.]]','[[Composing in the wrong order. ~~ Ulte kram mein composition.]]']};
