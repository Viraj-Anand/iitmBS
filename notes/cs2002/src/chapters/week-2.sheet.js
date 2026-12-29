const mem={
 bigo:'[[Drop constants, keep the biggest term. ~~ Constant chhodo, sabse bada term rakho.]]',
 quad:'[[Selection is always quadratic; insertion rewards sorted input. ~~ Selection hamesha quadratic; insertion sorted input ka inaam deta hai.]]',
 merge:'[[Halve, sort, merge: n log n always. ~~ Aadha, sort, merge: hamesha n log n.]]',
 rec:'[[Unroll until the base case and add. ~~ Base case tak kholo aur jodo.]]'};
module.exports={mem,sheet:[['Analysis',[
 ['O, Ω, Θ','[[upper, lower, both ~~ upar, neeche, dono]]','=f ≤ c·g, f ≥ c·g, both','bigo','analysis'],
 ['Sequence and nesting','[[combine costs ~~ cost jodo]]','=add means max; nest means multiply','bigo','analysis'],
 ['Recurrences','[[recursive code ~~ recursive code]]','=2T(n/2)+n gives Θ(n log n)','rec','recurrence']]],
 ['Search and sort',[
 ['Binary search','[[sorted list ~~ sorted list]]','=O(log n)','rec','search'],
 ['Selection sort','[[few swaps ~~ kam swap]]','=n(n−1)/2 comparisons','quad','selection'],
 ['Insertion sort','[[nearly sorted ~~ lagbhag sorted]]','=best n−1, worst n(n−1)/2','quad','insertion'],
 ['Merge sort','[[guaranteed speed ~~ pakki speed]]','=O(n log n), extra O(n)','merge','merge']]]],
mistakes:['[[Reading O as the exact growth. ~~ O ko exact growth samajhna.]]','[[Using binary search on an unsorted list. ~~ Unsorted list par binary search.]]','[[Saying selection sort is fast on sorted input. ~~ Sorted input par selection sort ko tez kehna.]]']};
