(()=>{
  walk('d-mapred',[
    ['Input','Input','Two blocks of a file sit on two machines.','File ke do blocks do machines par.','block 1: "spark map spark"\nblock 2: "map reduce"'],
    ['Map','Map','Each word becomes a pair.','Har word ek pair banta hai.','(spark,1) (map,1) (spark,1)\n(map,1) (reduce,1)'],
    ['Shuffle','Shuffle','Equal keys go to the same reducer. This uses the network.','Same keys ek hi reducer par. Network lagta hai.','spark:[1,1]  map:[1,1]  reduce:[1]'],
    ['Reduce','Reduce','The values of each key are added.','Har key ki values judti hain.','spark 2, map 2, reduce 1']]);
  calc('d-sort',[['data in GB',10,1000,10,200],['memory in GB',4,64,4,16],['block size in MB',64,256,64,128]],([d,m,b])=>({head:['quantity','value'],rows:[['sorted runs',Math.ceil(d/m)],['HDFS blocks',Math.ceil(d*1024/b)],['fits in memory at once',d<=m?'yes':'no']],
    note:d<=m?L('It fits, so a normal in memory sort works.','Aa jaata hai, saada in memory sort chalega.'):L(`Sort ${Math.ceil(d/m)} runs, then merge them.`,`${Math.ceil(d/m)} runs sort karo, phir merge.`)}));
})();
