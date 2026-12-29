const mem={
 cluster:'[[Action, job, stage, task. Shuffles cut stages. ~~ Action, job, stage, task. Shuffle stage kaatta hai.]]',
 lazy:'[[No action, no work. ~~ Action nahi to kaam nahi.]]',
 rdd:'[[Write the data after every line. ~~ Har line ke baad data likho.]]',
 shared:'[[Broadcast big read only values; cache what you reuse. ~~ Badi read only value broadcast; dobara use ho to cache.]]'};
module.exports={mem,sheet:[['Spark',[
 ['Architecture','[[who does what ~~ kaun kya kare]]','=driver, executors, cluster manager','cluster','cluster'],
 ['YARN','[[cluster resources ~~ cluster resources]]','=operating system of the cluster','[[Spark and MapReduce run on it. ~~ Spark, MapReduce is par.]]','yarn'],
 ['Lazy','[[when it runs ~~ kab chalta]]','=transformations wait for actions','lazy','lazy'],
 ['flatMap','[[many outputs ~~ kai output]]','=map then flatten','rdd','rdd'],
 ['Broadcast','[[shared value ~~ saanjhi value]]','=sc.broadcast(v).value','shared','shared'],
 ['Average per key','[[hits per user ~~ har user ke hits]]','=groupBy, count, then avg','[[Two steps. ~~ Do step.]]','sql']]]],
mistakes:['[[Saying a transformation printed something by itself. ~~ Ye maanna ki transformation khud kuch print karega.]]','[[Using the SparkContext inside an executor function. ~~ Executor function mein SparkContext.]]','[[Counting stages without the shuffles. ~~ Shuffles bhoolkar stages ginna.]]']};
