module.exports={mem:{
plan:'[[Decide first whether a question is about a single value, a collection, control flow, or an object. ~~ Pehle tay karo ki sawaal ek value, ek collection, control flow, ya object ke baare mein hai.]]',
traps:'[[Slices always exclude their end bound; trace code line by line rather than guessing. ~~ Slices hamesha apna end bound chhod dete hain; code ko guess karne ki jagah line by line chalaao.]]'
},
sheet:[
['Choosing a tool',[
 ['Single value','[[type, casting, operators ~~ type, casting, operators]]','=weeks 1 to 2','plan','plan'],
 ['Collection','[[list, dict, set, tuple ~~ list, dict, set, tuple]]','=weeks 4 to 5','plan','plan'],
 ['Control flow','[[loop, condition, recursion ~~ loop, condition, recursion]]','=weeks 2, 3, 9','plan','plan'],
 ['Object','[[class, exception ~~ class, exception]]','=week 10','plan','plan']
]],
['Common traps',[
 ['Slicing','[[always excludes the end ~~ hamesha end chhod deta hai]]','=strings, lists, NumPy alike','traps','traps'],
 ['Tracing','[[write each variable down ~~ har variable likho]]','=do not guess the output','traps','traps']
]]
],
mistakes:[
'[[Jumping to an answer without first deciding which week the question is really about. ~~ Pehle ye tay kiye bina jawab par kood jaana, ye tay kiye bina ki sawaal asal mein kis hafte ka hai.]]',
'[[Mixing up // and /, or break and continue, under exam pressure. ~~ Exam ke pressure mein // aur /, ya break aur continue, mila dena.]]'
]};
