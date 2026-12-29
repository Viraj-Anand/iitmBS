module.exports={mem:{
dict:'[[d[key] raises KeyError if missing; d.get(key, default) does not. ~~ d[key] se missing key par KeyError aati hai; d.get(key, default) se nahi.]]',
scope:'[[A name assigned inside a function is local unless declared global or nonlocal. ~~ Function ke andar assign kiya naam local hota hai, jab tak global ya nonlocal na kaha jaaye.]]',
iter:'[[iter() gives an iterator, next() steps it, yield pauses a generator instead of ending it. ~~ iter() se iterator milta hai, next() aage badhaata hai, yield generator ko rokta hai, khatam nahi karta.]]',
functional:'[[map applies a function to every item, filter keeps only some, lambda is a one-line function. ~~ map har item par function lagata hai, filter kuch hi rakhta hai, lambda ek-line ka function hai.]]'
},
sheet:[
['Dictionaries and scope',[
 ['Dictionaries','[[key, value pairs ~~ key, value pairs]]','=d[k], d.get(k, default)','dict','dict'],
 ['Scope','[[local vs global ~~ local vs global]]','=global x, nonlocal x','scope','scope']
]],
['Iterators and tools',[
 ['Iterators','[[iter, next ~~ iter, next]]','=StopIteration when done','iter','iter'],
 ['Functional tools','[[map, filter, lambda ~~ map, filter, lambda]]','=one-line functions','functional','functional']
]]
],
mistakes:[
'[[Using d[key] on a key that may be missing instead of the safer d.get(key, default). ~~ Shayad missing key par d[key] use karna, safer d.get(key, default) ki jagah.]]',
'[[Forgetting to write global inside a function before changing an outer variable. ~~ Bahar wale variable ko badalne se pehle function ke andar global likhna bhool jaana.]]',
'[[Expecting map() or filter() to print a list directly without wrapping it in list(). ~~ list() mein lapete bina map() ya filter() se seedhe list print hone ki ummeed karna.]]'
]};
