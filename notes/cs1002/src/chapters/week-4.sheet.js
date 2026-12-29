module.exports={mem:{
lists:'[[Lists are changeable: append, pop, sort all edit in place. A list of lists makes a matrix. ~~ Lists badli ja sakti hain: append, pop, sort sab jagah par badalte hain. List ki list se matrix banta hai.]]',
comp:'[[[expr for item in source if condition] builds a list in one line. ~~ [expr for item in source if condition] ek line mein list banaata hai.]]',
settuple:'[[Tuple: fixed once made. Set: unique items, no fixed order. ~~ Tuple: banne ke baad fixed. Set: unique items, order fixed nahi.]]',
func:'[[def name(parameters): ... return value. A default value can be skipped by the caller. ~~ def name(parameters): ... return value. Default value ko caller chhod sakta hai.]]'
},
sheet:[
['Collections',[
 ['Lists','[[ordered, changeable ~~ ordered, badli ja sakti]]','=append, pop, sort, slice','lists','lists'],
 ['Tuples and sets','[[fixed vs unique ~~ fixed vs unique]]','=(fixed) and {unique}','settuple','settuple']
]],
['Comprehensions and functions',[
 ['Comprehension','[[one line loop ~~ ek line ka loop]]','=[expr for x in src if cond]','comp','comp'],
 ['Functions','[[def with defaults ~~ def with defaults]]','=def f(x, n=2): return ...','func','func']
]]
],
mistakes:[
'[[Forgetting that a list of lists needs two indices, M[row][col]. ~~ Bhool jaana ki list ki list ke liye do indices chahiye, M[row][col].]]',
'[[Trying to change a tuple after it is made. ~~ Tuple banne ke baad use badalne ki koshish karna.]]',
'[[Writing the comprehension parts in the wrong order (condition before the loop). ~~ Comprehension ke parts galat kram mein likhna (loop se pehle condition).]]'
]};
