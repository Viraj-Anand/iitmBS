const mem={why:'[[One code, many types, checked early. ~~ Ek code, kai types, jaanch pehle.]]',bounds:'[[A bound buys you its methods. ~~ Bound se uske methods milte hain.]]',wildcards:'[[Read with extends, write with super. ~~ Padho extends se, likho super se.]]',erasure:'[[Types are checked, then erased. ~~ Types jaanche, phir mitaaye.]]'};
module.exports={mem,sheet:[['Generics',[
 ['Generic class and method','[[type variable ~~ type variable]]','=class Box<T>; <T> void f(T x)','why','why'],
 ['Bounds','[[limit T ~~ T ki seema]]','=<T extends Number>, <T extends A & B>','bounds','bounds'],
 ['Wildcards','[[unknown type ~~ anjaan type]]','=?, ? extends S, ? super S','wildcards','wildcards']]],
 ['Run time',[
 ['Erasure','[[what remains ~~ kya bachta hai]]','=T to first bound or Object; no new T()','erasure','erasure']]]],
mistakes:['[[Treating List of Integer as a List of Number. ~~ List&lt;Integer&gt; ko List&lt;Number&gt; samajhna.]]','[[Adding to a ? extends list. ~~ ? extends list mein add karna.]]','[[Overloading only on the type argument. ~~ Sirf type argument se overload karna.]]']};
