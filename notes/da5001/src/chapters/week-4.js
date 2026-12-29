(()=>{
  calc('d-stages',[['actions in the program',1,5,1,2],['shuffles per job',0,4,1,1],['partitions per stage',2,64,2,8],['cores in total',2,32,2,4]],([a,s,p,c])=>{const st=s+1,t=a*st*p;return{head:['quantity','value'],rows:[['jobs',a],['stages per job',st],['tasks in total',t],['waves per stage',Math.ceil(p/c)]],note:L('Each shuffle adds a stage boundary. Nothing is reused here, as if nothing were cached.','Har shuffle ek stage boundary jodta hai. Yahan kuch cache nahi maana.')}});
  walk('d-rdd',[
    ['Data','Data','Start with four numbers in two partitions.','Do partitions mein chaar numbers.','sc.parallelize([1, 2, 3, 4], 2)'],
    ['filter','filter','Keep the even ones. Nothing has run yet.','Even rakho. Abhi kuch chala nahi.','.filter(lambda x: x % 2 == 0)    # 2, 4'],
    ['map','map','Make pairs. Still nothing has run.','Pairs banao. Abhi bhi kuch nahi chala.','.map(lambda x: (x % 4, x))       # (2,2), (0,4)'],
    ['reduceByKey','reduceByKey','Add values of the same key. Still a transformation.','Same key ki values jodo. Abhi bhi transformation.','.reduceByKey(lambda a, b: a + b)'],
    ['collect','collect','The action runs everything and returns the list.','Action sab chalakar list lautata hai.','.collect()   # [(0, 4), (2, 2)] in some order']]);
})();
