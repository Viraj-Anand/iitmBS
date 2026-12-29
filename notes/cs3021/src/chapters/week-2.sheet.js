module.exports={mem:{regex:'[[Star first, then join, then union. ~~ Pehle star, phir jodna, phir union.]]',count:'[[Count strings, not ways of building them. ~~ Strings gino, banane ke tareeke nahi.]]',elim:'[[In, loop star, out. ~~ Andar, loop ka star, bahar.]]'},
sheet:[['[[Regular expressions ~~ Regular expressions]]',[
['Precedence','[[reading ~~ padhna]]','=star, concatenation, union','regex','regex'],
['Empty cases','[[edge cases ~~ edge cases]]','\\emptyset^{*}=\\varepsilon,\\ R\\emptyset=\\emptyset','regex','regex'],
['Useful identity','[[any order ~~ koi bhi kram]]','(a+b)^{*}=(a^{*}b^{*})^{*}','regex','regex'],
['Strings in 0*1*','[[length n ~~ length n]]','n+1','count','counting'],
['State elimination','[[DFA to regex ~~ DFA se regex]]','R_{ij}+R_{ik}R_{kk}^{*}R_{kj}','elim','convert']]]],
mistakes:['[[Reading 01* as (01)*. ~~ 01* ko (01)* padhna.]]','[[Counting the same string twice because two parts can produce it. ~~ Do hisson se banne wali string ko do baar ginna.]]','[[Forgetting the self loop star when eliminating a state. ~~ State hatate waqt self loop ka star bhoolna.]]']};
