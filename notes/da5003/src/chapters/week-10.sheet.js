const mem={
 erm:'[[Smallest training error inside H. ~~ H ke andar sabse kam training error.]]',
 srm:'[[Training error plus a richness penalty. ~~ Training error plus bhaaripan penalty.]]',
 compression:'[[Rebuild from few examples, then it generalises. ~~ Kam examples se ban jaye to generalise.]]'};
module.exports={mem,sheet:[['Model selection',[
 ['ERM','[[fit ~~ fit]]','\\arg\\min_{h\\in H}\\hat R(h)','erm','erm'],
 ['SRM','[[choose class ~~ class chuno]]','\\hat R+penalty','srm','srm'],
 ['Compression','[[few examples ~~ kam examples]]','O(k\\ln n/n)','compression','compression']]]],
mistakes:['[[Choosing the class by training error alone. ~~ Sirf training error se class chunna.]]','[[Thinking more capacity always helps. ~~ Zyada capacity ko hamesha accha maanna.]]','[[Calling approximation error a data problem. ~~ Approximation error ko data ki dikkat kehna.]]']};
