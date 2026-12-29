const mem={inherit:'[[Parents are built first. ~~ Pehle parent banta hai.]]',dispatch:'[[Compiler asks the variable, run time asks the object. ~~ Compiler variable se poochta hai, run time object se.]]',casting:'[[Up is free, down is checked. ~~ Upar muft, neeche jaanch.]]',modifiers:'[[private, package, protected, public: each wider than the last. ~~ private, package, protected, public: har agla chauda.]]',object:'[[Overload at compile time, override at run time. ~~ Overload compile time, override run time.]]'};
module.exports={mem,sheet:[['Hierarchies',[
 ['Constructor order','[[building ~~ banana]]','=super(…) first; top class runs first','inherit','inherit'],
 ['Dynamic dispatch','[[which body ~~ kaunsa body]]','=instance methods by object; fields and static by declared type','dispatch','dispatch'],
 ['Casting','[[change the view ~~ nazariya badlo]]','=upcast automatic; downcast with instanceof check','casting','casting']]],
 ['Controls',[
 ['Access','[[who sees ~~ kaun dekhe]]','=private, (package), protected, public','modifiers','modifiers'],
 ['static and final','[[class level, fixed ~~ class wala, pakka]]','=static: no this; final: no reassign, override or extend','modifiers','modifiers'],
 ['equals and hashCode','[[sameness ~~ barabari]]','=public boolean equals(Object o)','object','object']]]],
mistakes:['[[Expecting a field to be dispatched like a method. ~~ Field ko method jaisa dynamic samajhna.]]','[[Calling a subclass only method through a superclass variable. ~~ Superclass variable se sirf subclass wala method call karna.]]','[[Writing equals with the class as parameter type and thinking it overrides. ~~ equals mein class type ka parameter likh kar override samajhna.]]']};
