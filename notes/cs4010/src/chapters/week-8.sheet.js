module.exports={mem:{hash:'[[Salted slow hash, check with compare. ~~ Salted dheema hash, compare se jaanch.]]',jwt:'[[Readable but tamper evident. ~~ Padha ja sakta par chhedchhad pakdi jaati.]]',guard:'[[401 who, 403 not allowed. ~~ 401 kaun, 403 ijazat nahi.]]'},
sheet:[['[[Security ~~ Suraksha]]',[
['bcrypt','[[store ~~ rakhna]]','=hash and compare, random salt','hash','hash'],
['Cost','[[rounds ~~ rounds]]','\\text{work}\\propto 2^{r}','hash','hash'],
['JWT','[[parts ~~ hisse]]','=header.payload.signature','jwt','jwt'],
['verify','[[checks ~~ jaanch]]','=signature and expiry','jwt','jwt'],
['Bearer','[[header ~~ header]]','=Authorization: Bearer token','guard','guard']]]],
mistakes:['[[Putting secrets in the JWT payload ~~ Gupt cheez JWT payload mein daalna]]']};
