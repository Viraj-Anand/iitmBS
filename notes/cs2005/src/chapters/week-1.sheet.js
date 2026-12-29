const mem={types:'[[Static: checked before running. Dynamic: checked while running. ~~ Static: chalne se pehle jaanch. Dynamic: chalte waqt.]]',memory:'[[Stack for calls, heap for objects. ~~ Calls ke liye stack, objects ke liye heap.]]',params:'[[Everything is passed by value, even references. ~~ Sab by value jaata hai, reference bhi.]]',oop:'[[Subtyping is about use, inheritance about reuse. ~~ Subtyping use ka, inheritance reuse ka.]]'};
module.exports={mem,sheet:[['Ideas',[
 ['Typing','[[when checked ~~ kab jaanch]]','=static (Java) or dynamic','types','types'],
 ['Run model','[[source to machine ~~ source se machine]]','=javac to bytecode, run by JVM','types','types']]],
 ['Memory',[
 ['Scope and lifetime','[[text against time ~~ text banaam samay]]','=scope: where named; lifetime: how long stored','memory','memory'],
 ['Stack and heap','[[two areas ~~ do jagah]]','=activation records; objects + garbage collection','memory','memory'],
 ['Parameters','[[copies ~~ copies]]','=value copied, or reference copied','params','params'],
 ['OOP','[[four ideas ~~ chaar ideas]]','=abstraction, encapsulation, inheritance, dynamic lookup','oop','oop']]]],
mistakes:['[[Calling a dead variable and an out of scope variable the same thing. ~~ Mar chuke variable aur scope se bahar variable ko ek samajhna.]]','[[Expecting a method to swap the variables of its caller. ~~ Sochna ki method caller ke variables swap kar dega.]]','[[Thinking private inheritance of code gives a subtype. ~~ Code reuse ko subtype samajhna.]]']};
