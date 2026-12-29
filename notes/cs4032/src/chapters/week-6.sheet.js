module.exports={mem:{scope:'[[Resolve inward out: innermost declaration of a name wins (shadowing). ~~ Andar se bahar resolve: naam ki sabse andar wali declaration jeetti hai (shadowing).]]',activation:'[[Activation record: return address, saved registers, params/locals, dynamic link (and sometimes a static link). ~~ Activation record: return address, saved registers, params/locals, dynamic link (aur kabhi static link).]]'},
sheet:[['[[Scope and activation records ~~ Scope aur activation records]]',[
['Symbol table','[[name \\to decl ~~ name \\to decl]]','=\\text{maps names to declarations}','scope','scope'],
['Shadowing','[[inner wins ~~ inner jeetta hai]]','=\\text{innermost declaration found}','scope','scope'],
['Dynamic link','[[back to caller ~~ caller tak wapas]]','=\\text{pointer to caller\'s frame}','activation','activation'],
['Static link','[[lexical enclosing ~~ lexical enclosing]]','=\\text{pointer to enclosing function\'s frame}','activation','activation'],
['Recursion','[[fresh frame each call ~~ har call ka naya frame]]','=\\text{own copy of locals every time}','activation','activation']]]],
mistakes:['[[Confusing the dynamic link (points to the caller) with the static link (points to the lexically enclosing function) - they can be different frames entirely. ~~ Dynamic link (caller ki taraf) ko static link (lexically enclosing function ki taraf) se ulatna - ye poori tarah alag frames ho sakte hain.]]']};
