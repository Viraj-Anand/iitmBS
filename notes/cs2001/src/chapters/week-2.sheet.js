const mem={
 keys:'[[Super: unique. Candidate: unique and nothing extra. Primary: the chosen one. ~~ Super: unique. Candidate: unique aur kuch fuzool nahi. Primary: chuni hui.]]',
 create:'[[numeric(p,d): p digits in all, d after the point. ~~ numeric(p,d): kul p digits, d point ke baad.]]',
 select:'[[FROM builds, WHERE filters, SELECT picks. ~~ FROM banata hai, WHERE chhanta hai, SELECT chunta hai.]]',
 null:'[[Nothing equals NULL. Ask IS NULL. ~~ NULL ke barabar kuch nahi. IS NULL poochho.]]'};
module.exports={mem,sheet:[['Model and keys',[
 ['Keys','[[identify rows ~~ row pehchano]]','=primary ⊂ candidate ⊂ superkey','keys','keys'],
 ['Foreign key','[[link tables ~~ tables jodo]]','=REFERENCES other(key)','[[Matches a key value or is NULL. ~~ Key value se match ya NULL.]]','keys']]],
 ['SQL',[
 ['CREATE TABLE','[[define ~~ define]]','=types, PRIMARY KEY, FOREIGN KEY, CHECK, NOT NULL','create','ddl'],
 ['SELECT','[[read ~~ padho]]','=SELECT DISTINCT … FROM … WHERE … ORDER BY','select','select'],
 ['LIKE','[[patterns ~~ patterns]]','=% any run, _ exactly one','[[Count the underscores. ~~ Underscore gino.]]','select'],
 ['NULL','[[unknown ~~ unknown]]','=comparison gives unknown','null','nulls']]]],
mistakes:['[[Writing = NULL instead of IS NULL. ~~ IS NULL ki jagah = NULL likhna.]]','[[Forgetting that SELECT keeps duplicates. ~~ Bhoolna ki SELECT duplicates rakhta hai.]]','[[Deciding a key from the current rows alone. ~~ Sirf maujooda rows dekh kar key tay karna.]]']};
