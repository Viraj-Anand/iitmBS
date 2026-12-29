module.exports={mem:{
vars:'[[A name points to a value; the same name can point to a new type later. ~~ Naam ek value ki taraf point karta hai; wahi naam baad mein naya type bhi point kar sakta hai.]]',
types:'[[int, float, str, bool. Casting changes the type, it does not change the meaning. ~~ int, float, str, bool. Casting type badalta hai, matlab nahi.]]',
ops:'[[// floors, % is the remainder, / is always a float, ** is power. ~~ // floor karta hai, % remainder hai, / hamesha float hai, ** power hai.]]',
errors:'[[SyntaxError: line unreadable. NameError: name not made yet. IndentationError: spacing does not match. ~~ SyntaxError: line padhi hi nahi gayi. NameError: naam bana hi nahi. IndentationError: spacing match nahi karti.]]'
},
sheet:[
['Types',[
 ['Basic types','[[what they hold ~~ kya rakhte hain]]','=int, float, str, bool','types','types'],
 ['Casting','[[int(), float(), str() ~~ int(), float(), str()]]','=changes type only','types','types']
]],
['Operators',[
 ['Arithmetic','[[+ - * / // % ** ~~ + - * / // % **]]','=usual sums, floor, remainder, power','operators','operators'],
 ['Precedence','[[what runs first ~~ pehle kya chalta hai]]','=** then */% then +- then compare then not, and, or','operators','operators'],
 ['Errors','[[three common kinds ~~ teen aam kism]]','=Syntax, Name, Indentation','errors','errors']
]]
],
mistakes:[
'[[Expecting / to give an int even when both numbers divide evenly. ~~ Dono number poore bante hon tab bhi / se int ki ummeed karna.]]',
'[[Mixing up // (floor division) and % (remainder). ~~ // (floor division) aur % (remainder) ko mila dena.]]',
'[[Forgetting that "7" (a string) is never equal to 7 (a number). ~~ Bhool jaana ki "7" (string) kabhi 7 (number) ke barabar nahi.]]'
]};
