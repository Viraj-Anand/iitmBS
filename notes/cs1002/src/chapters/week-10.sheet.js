module.exports={mem:{
exc:'[[try runs risky code, except catches a matching error, finally always runs. ~~ try risky code chalata hai, except matching error ko pakadta hai, finally hamesha chalta hai.]]',
class:'[[__init__ runs when an object is made; self refers to that particular object. ~~ Object banne par __init__ chalta hai; self us khaas object ko refer karta hai.]]',
inherit:'[[A child class inherits everything, and its own method overrides the parent one. ~~ Child class sab kuch inherit karti hai, aur uska apna method parent ka override kar deta hai.]]'
},
sheet:[
['Exceptions',[
 ['try-except-finally','[[catch, then always run ~~ pakdo, phir hamesha chalao]]','=try, except, finally','exc','exc']
]],
['Classes',[
 ['__init__ and self','[[set up, refer to the object ~~ set up, object ko refer karo]]','=class C: def __init__(self, ...)','class','class'],
 ['Inheritance','[[child gets parent methods ~~ child ko parent ke methods milte hain]]','=class Child(Parent):','inherit','inherit']
]]
],
mistakes:[
'[[Putting the except for the wrong error type first, when several except blocks are stacked. ~~ Kayi except blocks mein galat error type wala pehle rakh dena.]]',
'[[Forgetting self as the first parameter of a method. ~~ Method ke pehle parameter mein self bhool jaana.]]',
'[[Thinking the parent class also uses the overriding method defined in the child. ~~ Ye sochna ki parent class bhi child mein likhe override karne wale method ko use karti hai.]]'
]};
