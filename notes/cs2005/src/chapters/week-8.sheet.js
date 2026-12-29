const mem={clone:'[[Shallow shares the insides, deep copies them. ~~ Shallow andar share karta hai, deep copy karta hai.]]',infer:'[[var is inferred once, then fixed. ~~ var ek baar tay, phir pakka.]]',lambdas:'[[One abstract method, one lambda. ~~ Ek abstract method, ek lambda.]]',refs:'[[Only calling a method? Name it. ~~ Sirf method bulana ho to naam do.]]'};
module.exports={mem,sheet:[['Copies',[
 ['clone','[[copy an object ~~ object copy]]','=implements Cloneable; (T) super.clone(); clone mutable fields','clone','clone'],
 ['var','[[inferred local ~~ andaaza local]]','=var x = value;','infer','infer']]],
 ['Functions',[
 ['Functional interfaces','[[function types ~~ function types]]','=Predicate, Function, Consumer, Supplier, Comparator','lambdas','lambdas'],
 ['Method references','[[short lambdas ~~ chhote lambdas]]','=String::length, Integer::parseInt, X::new','refs','refs']]]],
mistakes:['[[Calling a shallow clone independent. ~~ Shallow clone ko azaad samajhna.]]','[[Declaring a field with var. ~~ Field ko var se declare karna.]]','[[Changing a local that a lambda uses. ~~ Lambda wale local ko badalna.]]']};
