const mem={
 divide:'[[Split, solve, combine. ~~ Todo, hal karo, jodo.]]',
 spark:'[[MapReduce: disk and barriers. Spark: memory and laziness. ~~ MapReduce: disk aur barrier. Spark: memory aur laziness.]]',
 sort:'[[Sort runs that fit, then merge. ~~ Memory mein aane wale runs sort, phir merge.]]'};
module.exports={mem,sheet:[['Foundations',[
 ['Divide and conquer','[[big problem ~~ badi problem]]','=split, solve, combine','divide','divide'],
 ['MapReduce','[[batch over keys ~~ keys par batch]]','=map, shuffle, reduce','spark','mapreduce'],
 ['External sort','[[data exceeds memory ~~ data memory se bada]]','\\lceil D/M\\rceil\\ \\text{runs}','sort','sort'],
 ['Hashing','[[place a key ~~ key ki jagah]]','h(k)\\bmod p','[[Equal keys meet. ~~ Same keys milti hain.]]','hash']]]],
mistakes:['[[Saying Spark never uses disk. ~~ Ye kehna ki Spark disk kabhi use nahi karta.]]','[[Rounding block counts down. ~~ Blocks ki ginti neeche round karna.]]','[[Forgetting the merge across machines. ~~ Machines ke beech merge bhoolna.]]']};
