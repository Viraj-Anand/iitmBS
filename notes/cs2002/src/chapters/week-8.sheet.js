const mem={
 inv:'[[Taking from the right counts all left leftovers. ~~ Daayein se lene par baayein ke saare bache gino.]]',
 closest:'[[Solve halves, then check only the strip. ~~ Aadhe hal karo, phir sirf strip.]]',
 kara:'[[Three products instead of four. ~~ Chaar ki jagah teen guna.]]',
 tree:'[[Compare a with b^d: root, all levels, or leaves. ~~ a ko b^d se compare: root, sab level, ya leaves.]]',
 select:'[[Recurse on one side only. ~~ Sirf ek taraf recurse.]]'};
module.exports={mem,sheet:[['Divide and conquer',[
 ['Inversions','[[ranking distance ~~ ranking ka fark]]','=O(n log n)','inv','inversions'],
 ['Closest pair','[[points in a plane ~~ plane mein points]]','=O(n log n)','closest','closest'],
 ['Karatsuba','[[big numbers ~~ bade number]]','=3T(n/2)+n, n^1.59','kara','multiply'],
 ['Recurrence rule','[[aT(n/b)+n^d ~~ aT(n/b)+n^d]]','=compare a with b^d','tree','trees'],
 ['Quickselect','[[k-th smallest ~~ k-waan chhota]]','=expected O(n)','select','select'],
 ['Median of medians','[[worst case selection ~~ worst case selection]]','=groups of 5, O(n)','select','select']]]],
mistakes:['[[Counting only adjacent pairs as inversions. ~~ Sirf padosi jodiyan ginna.]]','[[Keeping four products and expecting a speed up. ~~ Chaar guna rakh kar speed ki umeed.]]','[[Recursing into both sides in quickselect. ~~ Quickselect mein dono taraf recurse.]]']};
