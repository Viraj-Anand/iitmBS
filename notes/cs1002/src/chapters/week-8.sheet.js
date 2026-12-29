module.exports={mem:{
read:'[[with open(name) as f closes the file for you. read() gives one string, readlines() gives a list of lines. ~~ with open(name) as f file ko khud band kar deta hai. read() ek string deta hai, readlines() lines ki list.]]',
apps:'[[A Caesar cipher shifts letters by a fixed amount, wrapping from z to a. ~~ Caesar cipher letters ko fixed amount se shift karta hai, z se a par ghoom kar.]]'
},
sheet:[
['Files',[
 ['Opening','[[modes r, w, a ~~ modes r, w, a]]','=with open(name, mode) as f','read','read'],
 ['Reading','[[read, readlines, for line in f ~~ read, readlines, for line in f]]','=whole string, list of lines, one at a time','read','read']
]],
['Applications',[
 ['Caesar cipher','[[shift letters ~~ letters shift karo]]','=wrap z to a','apps','apps']
]]
],
mistakes:[
'[[Using f.read() to count lines when readlines() or a for loop is simpler and safer for large files. ~~ Lines ginne ke liye f.read() use karna jabki readlines() ya for loop bada aur safe tareeka hai.]]',
'[[Forgetting that each line from readlines() still carries a trailing newline character. ~~ Bhool jaana ki readlines() se har line ke saath ek aakhri newline bhi aata hai.]]'
]};
