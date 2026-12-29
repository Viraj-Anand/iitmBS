const mem={
 rules:'[[Sequence multiplies, cases add. ~~ Kram guna, cases jod.]]',
 perm:'[[Divide by factorials of repeats. ~~ Dohraav ke factorial se bhaag.]]',
 binom:'[[Pascal: in or out. ~~ Pascal: andar ya bahar.]]',
 paths:'[[Choose which steps go up. ~~ Upar wale steps chuno.]]',
 sampling:'[[Favourable over total. ~~ Anukool bataa kul.]]'};
module.exports={mem,sheet:[['Counting',[
 ['Rules','[[basics ~~ basics]]','=multiply, add, divide','rules','rules'],
 ['Permutations','[[ordered ~~ kram wale]]','n!/(n-k)!','perm','perm'],
 ['Binomial','[[subsets ~~ subsets]]','\\binom nk','binom','binom'],
 ['Paths','[[grid ~~ grid]]','\\binom{m+n}{n}','paths','paths'],
 ['Sampling','[[probability ~~ probability]]','\\binom nk\\ \\text{or}\\ n^k','sampling','sampling']]]],
mistakes:['[[Counting order when it does not matter. ~~ Kram na ho tab bhi ginna.]]','[[Adding the two legs of a path. ~~ Path ke hisse jodna.]]','[[Ignoring repeated letters. ~~ Dohraaye akshar bhoolna.]]']};
