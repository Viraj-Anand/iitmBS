module.exports={mem:{disk:'[[SSTF is fast on average but can starve a far request. ~~ SSTF average mein tez hai par door wali request ko rok sakta hai.]]',fs:'[[Two hard links to one file share the same inode. ~~ Ek file ke do hard links ek hi inode share karte hain.]]'},
sheet:[['[[Storage ~~ Storage]]',[
['FCFS','[[arrival order ~~ arrival order]]','=\\text{sum of consecutive distances}','disk','disk'],
['SSTF','[[nearest next ~~ sabse paas wala next]]','=\\text{can starve a far request}','disk','disk'],
['SCAN','[[one sweep, then reverse ~~ ek sweep, phir ulta]]','=\\text{elevator}','disk','disk'],
['C-SCAN','[[one direction only ~~ sirf ek disha]]','=\\text{even wait across tracks}','disk','disk'],
['Hard link','[[same inode ~~ wahi inode]]','=\\text{freed only when all links are gone}','fs','fs']]]],
mistakes:['[[Counting movement in the wrong order, instead of the order requests were served. ~~ Movement ko galat order mein ginna, serve hone ke order ki jagah.]]','[[Thinking a hard link is a copy of the data. ~~ Hard link ko data ki copy samajh lena.]]']};
