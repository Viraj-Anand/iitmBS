const mem={
 mapred:'[[map emits, shuffle groups, reduce combines. ~~ map nikalta, shuffle group karta, reduce jodta.]]',
 lazy:'[[Spark waits for an action. ~~ Spark action ka wait karta hai.]]'};
module.exports={mem,sheet:[['Big data and cloud',[
 ['MapReduce','[[batch counting ~~ batch ginti]]','=map, shuffle, reduce','mapred','scale'],
 ['Spark','[[fast repeated passes ~~ tez baar-baar pass]]','=in memory, lazy','lazy','spark'],
 ['BigQuery','[[SQL at scale ~~ bade star par SQL]]','=serverless, columnar','[[Select only needed columns. ~~ Sirf zaroori columns.]]','gcp'],
 ['Airflow','[[schedules ~~ schedule]]','=DAG of tasks','[[No cycles. ~~ Cycle nahi.]]','airflow'],
 ['Deploy','[[serve a model ~~ model serve]]','=API, Docker, endpoint','[[Load once. ~~ Ek baar load.]]','deploy']]]],
mistakes:['[[Thinking filter runs immediately in Spark. ~~ Ye sochna ki Spark mein filter turant chalta hai.]]','[[Using SELECT star on a wide BigQuery table. ~~ Chaudi BigQuery table par SELECT star.]]','[[Using a cluster for data that fits in memory. ~~ Memory mein aane wale data ke liye cluster.]]']};
