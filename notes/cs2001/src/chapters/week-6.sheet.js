const mem={
 nf:'[[The key, the whole key, nothing but the key. ~~ Key par, poori key par, aur sirf key par.]]',
 algo:'[[BCNF may lose a rule, 3NF synthesis never does. ~~ BCNF mein rule kho sakta hai, 3NF synthesis mein nahi.]]',
 mvd:'[[Independent sets must appear in all combinations. ~~ Azaad sets har combination mein aayein.]]',
 anomaly:'[[One fact, one place. ~~ Ek baat, ek jagah.]]'};
module.exports={mem,sheet:[['Normal forms',[
 ['2NF','[[no partial ~~ partial nahi]]','=non prime depends on the whole key','nf','nf'],
 ['3NF','[[no transitive ~~ transitive nahi]]','=X superkey or A prime','[[One escape: prime. ~~ Ek chhoot: prime.]]','nf'],
 ['BCNF','[[strict ~~ sakht]]','=every left side is a superkey','[[No escape. ~~ Koi chhoot nahi.]]','nf'],
 ['4NF','[[multivalued ~~ multivalued]]','=X ↠ Y non trivial needs X superkey','mvd','mvd']]],
 ['Method',[
 ['BCNF split','[[lossless ~~ lossless]]','=(X∪Y) and (R−(Y−X))','algo','decompose'],
 ['3NF synthesis','[[preserving ~~ preserving]]','=one table per rule of the cover, plus a key','[[Lossless and preserving. ~~ Lossless aur preserving.]]','decompose'],
 ['Anomalies','[[bad design ~~ kharab design]]','=insert, delete, update','anomaly','design']]]],
mistakes:['[[Calling a dependency partial when the left side is not part of a key. ~~ Key ka hissa na hone par bhi partial kehna.]]','[[Forgetting to check the prime attribute exception for 3NF. ~~ 3NF ki prime wali chhoot bhool jaana.]]','[[Assuming every MVD is a functional dependency. ~~ Har MVD ko FD samajhna.]]']};
