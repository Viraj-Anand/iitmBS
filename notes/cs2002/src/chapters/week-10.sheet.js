const mem={
 naive:'[[Try every start. ~~ Har start try karo.]]',
 bm:'[[Read the pattern backwards, jump forwards. ~~ Pattern peeche se padho, aage koodo.]]',
 rk:'[[Hash first, verify on a hit. ~~ Pehle hash, hit par verify.]]',
 kmp:'[[The pattern tells how far to fall back. ~~ Pattern batata hai kitna peeche girna hai.]]',
 auto:'[[States remember how much has matched. ~~ States yaad rakhte hain kitna mila.]]'};
module.exports={mem,sheet:[['String matching',[
 ['Simple method','[[short inputs ~~ chhote input]]','=O(mn)','naive','naive'],
 ['Boyer-Moore','[[large alphabet ~~ bada alphabet]]','=worst O(mn), often sublinear','bm','boyer'],
 ['Rabin-Karp','[[hashing windows ~~ window hash]]','=expected O(n+m)','rk','rabin'],
 ['KMP','[[guaranteed linear ~~ pakka linear]]','=O(n+m), fail table','kmp','kmp'],
 ['Automaton','[[fixed pattern or regex ~~ fixed pattern ya regex]]','=O(n) scan after building','auto','automata']]]],
mistakes:['[[Using the whole string as its own prefix in fail. ~~ fail mein poori string ko apna prefix maanna.]]','[[Reporting a hash hit without checking. ~~ Bina check hash hit ko match kehna.]]','[[Shifting backwards in Boyer-Moore. ~~ Boyer-Moore mein peeche khiskana.]]']};
