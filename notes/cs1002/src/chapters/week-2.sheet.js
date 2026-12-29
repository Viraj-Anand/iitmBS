module.exports={mem:{
strings:'[[s[a:b] starts at a, stops before b; a negative index counts from the end. ~~ s[a:b] a se shuru hota hai, b se pehle rukta hai; negative index aakhir se ginta hai.]]',
methods:'[[strip, split, join, replace, upper, lower: none of them change the original string. ~~ strip, split, join, replace, upper, lower: koi bhi original string nahi badalta.]]',
conditions:'[[Python runs the first true branch in an if-elif-else chain and skips the rest. ~~ Python if-elif-else chain mein pehla sach branch chalata hai aur baaki chhod deta hai.]]',
imports:'[[import module needs module.name; from module import name needs only name. ~~ import module ko module.name chahiye; from module import name ko sirf name chahiye.]]'
},
sheet:[
['Strings',[
 ['Slicing','[[s[a:b:step] ~~ s[a:b:step]]]','=start at a, stop before b','strings','strings'],
 ['Methods','[[strip, split, join, replace ~~ strip, split, join, replace]]','=return a new string','methods','methods']
]],
['Flow and imports',[
 ['if-elif-else','[[first true branch runs ~~ pehla sach branch chalta hai]]','=stop at the first match','conditions','conditions'],
 ['Imports','[[import vs from-import ~~ import vs from-import]]','=module.name or just name','imports','imports']
]]
],
mistakes:[
'[[Forgetting that the end bound of a slice is excluded. ~~ Bhool jaana ki slice ka end bound shaamil nahi hota.]]',
'[[Thinking .strip() or .replace() change the string itself, instead of returning a new one. ~~ Ye sochna ki .strip() ya .replace() string ko khud badal dete hain, jabki wo nayi string lautaate hain.]]',
'[[Checking an elif after an earlier true condition has already matched and stopped the chain. ~~ Pehle wale sach condition ke baad bhi elif check karte rehna, jabki chain wahin ruk chuki hoti hai.]]'
]};
