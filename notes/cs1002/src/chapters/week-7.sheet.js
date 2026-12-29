module.exports={mem:{
mix2:'[[Build the dictionary first, in your head or on paper, before answering a question about reading it. ~~ Dictionary ko pehle, dimaag mein ya kaagaz par bana lo, use padhne wale sawaal ka jawab dene se pehle.]]'
},
sheet:[
['Dictionaries in practice',[
 ['Counting pattern','[[d[k] = d.get(k, 0) + 1 ~~ d[k] = d.get(k, 0) + 1]]','=safe counting','mix2','mix2'],
 ['Reading back','[[.values(), .items() ~~ .values(), .items()]]','=walk the built dictionary','mix2','mix2']
]]
],
mistakes:[
'[[Using d[key] = d[key] + 1 to count, which fails the first time a key appears. ~~ Ginne ke liye d[key] = d[key] + 1 use karna, jo key ke pehli baar aane par fail ho jaata hai.]]',
'[[Answering about the dictionary before working out what it holds after the first loop finishes. ~~ Pehla loop khatam hone ke baad dictionary mein kya hai, wo nikale bina jawab de dena.]]'
]};
