module.exports={mem:{dp:'[[State, recurrence, base, order, answer. ~~ State, recurrence, base, kram, jawab.]]',classic:'[[Delete, insert, replace. ~~ Delete, insert, replace.]]',tree:'[[Take v or skip v. ~~ v lo ya chhodo.]]'},
sheet:[['DP',[
['Max subarray','[[end at i ~~ i par khatam]]','M_i=\\max(L_i,M_{i-1}+L_i)','dp','dp'],
['LIS','[[time ~~ time]]','O(n\\log n)','classic','classic'],
['Edit distance','[[time ~~ time]]','O(mn)','classic','classic'],
['Optimal BST','[[time ~~ time]]','O(n^3)','classic','classic'],
['Tree set','[[in and out ~~ in aur out]]','in_v=1+\\sum out_c','tree','tree']]]],
mistakes:['[[Returning the last table entry when the answer is a maximum over all ~~ Jawab max hai par aakhri entry lautana]]']};
