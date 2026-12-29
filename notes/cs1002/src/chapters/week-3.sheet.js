module.exports={mem:{
while:'[[while checks its condition before every pass, including the first. ~~ while har pass se pehle, pehli baar bhi, apni condition check karta hai.]]',
forr:'[[range(n) gives 0 to n minus 1; range(a,b,step) jumps by step. ~~ range(n) 0 se n minus 1 tak deta hai; range(a,b,step) step se chhalaang maarta hai.]]',
control:'[[break leaves the loop. continue skips to the next pass. pass does nothing. ~~ break loop chhod deta hai. continue agle pass par jaata hai. pass kuch nahi karta.]]',
format:'[[A nested loop runs inner times outer; an f-string formats inline with :.2f style specs. ~~ Nested loop inner guna outer baar chalta hai; f-string seedhe :.2f jaise specs se format karta hai.]]'
},
sheet:[
['Loops',[
 ['while','[[checks first, then runs ~~ pehle check, phir chalta hai]]','=repeat while true','while','while'],
 ['for and range','[[walks through items ~~ items mein se guzarta hai]]','=range(a,b,step)','forr','for']
]],
['Control and output',[
 ['break, continue, pass','[[stop, skip, do nothing ~~ ruko, skip karo, kuch nahi]]','=three keywords','control','control'],
 ['Nested loops','[[inner times outer ~~ inner guna outer]]','=m \\times n passes','format','format']
]]
],
mistakes:[
'[[Forgetting that range(n) stops at n minus 1, not n. ~~ Bhool jaana ki range(n) n minus 1 par rukta hai, n par nahi.]]',
'[[Using break when continue was needed, skipping the whole loop instead of one pass. ~~ continue ki jagah break use karna, poora loop hi skip ho jaata hai, ek pass nahi.]]',
'[[Adding the passes of a nested loop instead of multiplying them. ~~ Nested loop ke passes jod dena, guna karne ki jagah.]]'
]};
