const mem={
 pigeon:'[[Worst case, plus one. ~~ Sabse bura case, plus ek.]]',
 binomial:'[[Choose, and raise the numbers too. ~~ Choose, aur numbers ki power bhi.]]',
 general:'[[Equal things for named people: stars and bars. ~~ Ek jaisi cheezein, alag log: stars and bars.]]',
 stirling:'[[Alone, or into one of k groups. ~~ Akela, ya k groups mein se ek.]]'};
module.exports={mem,sheet:[['[[Pigeons and boxes ~~ Kabootar aur dibbe]]',[
 ['Pigeonhole','[[N in k boxes ~~ N, k dibbe]]','\\lceil N/k\\rceil','pigeon','pigeon'],
 ['To be sure','[[m in one box ~~ ek mein m]]','k(m-1)+1','pigeon','pigeon'],
 ['Binomial','[[power n ~~ power n]]','(x+y)^n=\\sum\\binom nkx^{n-k}y^k','binomial','binomial'],
 ['Stars and bars','x ≥ 0','\\binom{n+r-1}{n-1}','general','general'],
 ['Equal letters','[[words ~~ words]]','\\frac{n!}{n_1!\\,n_2!\\cdots}','general','general'],
 ['Onto functions','[[n to k ~~ n se k]]','k!\\,S(n,k)','stirling','stirling']]]],
mistakes:['[[Forgetting the plus one at the end. ~~ Aakhir ka plus ek bhoolna.]]','[[Forgetting the powers of the numbers inside the bracket. ~~ Bracket ke numbers ki power bhoolna.]]','[[Mixing up named and equal boxes. ~~ Naam wale aur ek jaise dibbe mila dena.]]']};
