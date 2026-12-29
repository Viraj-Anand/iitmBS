module.exports={mem:{
recbasics:'[[Every recursive function needs a base case, or it calls itself forever. ~~ Har recursive function ko base case chahiye, warna wo hamesha khud ko call karta rahega.]]',
recexamples:'[[A recursive call hands off a smaller version of the same problem. ~~ Recursive call usi problem ka chhota version aage de deta hai.]]',
binsearch:'[[Binary search needs a sorted list and takes about log base 2 of n steps. ~~ Binary search ko sorted list chahiye aur lagbhag log base 2 n steps lagte hain.]]'
},
sheet:[
['Recursion',[
 ['Base case','[[stops the calls ~~ calls ko rokta hai]]','=smallest input, direct answer','recbasics','recbasics'],
 ['Recursive case','[[problem on a smaller copy ~~ chhote copy par problem]]','=combine with the smaller answer','recexamples','recexamples']
]],
['Binary search',[
 ['Halving','[[sorted list only ~~ sirf sorted list]]','=\\log_2 n steps','binsearch','binsearch']
]]
],
mistakes:[
'[[Writing a recursive function with no base case, which never stops. ~~ Bina base case ke recursive function likhna, jo kabhi rukta nahi.]]',
'[[Running binary search on a list that is not sorted. ~~ Aisi list par binary search chalaana jo sorted nahi hai.]]'
]};
