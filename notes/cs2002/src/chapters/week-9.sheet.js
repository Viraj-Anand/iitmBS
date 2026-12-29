const mem={
 dp:'[[Define, find dependencies, fill in order. ~~ Define karo, dependency dekho, kram mein bharo.]]',
 grid:'[[From below plus from the left. ~~ Neeche wala plus baayein wala.]]',
 lcs:'[[Subword resets to 0, subsequence keeps the best. ~~ Subword 0 par lautta hai, subsequence best rakhti hai.]]',
 edit:'[[Replace, delete, insert: take the cheapest. ~~ Replace, delete, insert: sasta lo.]]',
 chain:'[[Choose the last multiplication. ~~ Aakhri guna chuno.]]'};
module.exports={mem,sheet:[['Dynamic programming',[
 ['Memoisation','[[repeated subproblems ~~ dohraye subproblems]]','=store, then reuse','dp','memo'],
 ['Grid paths','[[right and up only ~~ sirf right, up]]','=P(i,j)=P(i−1,j)+P(i,j−1)','grid','grid'],
 ['Common subword','[[neighbouring letters ~~ lagataar akshar]]','=1+W(i+1,j+1) or 0','lcs','subseq'],
 ['Common subsequence','[[skips allowed ~~ chhodna allowed]]','=1+L(i+1,j+1) or max of two','lcs','subseq'],
 ['Edit distance','[[spelling gap ~~ spelling ka fark]]','=O(mn)','edit','edit'],
 ['Matrix chain','[[best brackets ~~ best bracket]]','=O(n³)','chain','chain']]]],
mistakes:['[[Mixing up subword and subsequence. ~~ Subword aur subsequence mein gadbad.]]','[[Filling a table before its dependencies. ~~ Dependency se pehle table bharna.]]','[[Forgetting the border values in edit distance. ~~ Edit distance mein border values bhoolna.]]']};
