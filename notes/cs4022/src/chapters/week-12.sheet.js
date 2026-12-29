module.exports={mem:{attacks:'[[An overflow past a buffer can reach the saved return address and redirect execution. ~~ Buffer se aage overflow saved return address tak pahunch sakta hai aur execution redirect kar sakta hai.]]',defense:'[[A side channel leaks a secret through timing or cache behaviour, not a direct read. ~~ Side channel secret ko timing ya cache behaviour se leak karta hai, seedhi read se nahi.]]'},
sheet:[['[[Security ~~ Security]]',[
['Buffer overflow','[[overwrites ~~ overwrite karta hai]]','=\\text{saved return address}','attacks','attacks'],
['Stack canary','[[defense ~~ defense]]','=\\text{checked before returning}','defense','defense'],
['ASLR','[[defense ~~ defense]]','=\\text{randomise addresses}','defense','defense'],
['Side channel','[[leak ~~ leak]]','=\\text{timing, cache, not direct memory read}','defense','defense']]]],
mistakes:['[[Thinking the attacker needs to overwrite the return address before placing their code anywhere. ~~ Ye sochna ki attacker ko apna code kahin rakhne se pehle hi return address overwrite karna padega.]]','[[Calling a timing or cache attack a direct memory read; it never touches the secret\u2019s memory. ~~ Timing ya cache attack ko seedhi memory read keh dena; ye kabhi secret ki memory chhu ta hi nahi.]]']};
