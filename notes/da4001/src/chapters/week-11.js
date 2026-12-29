(()=>{
  walk('d-mapred',[
    ['Input','Input','Two machines hold one line each.','Do machines ke paas ek-ek line hai.','machine 1: "tea milk tea"\nmachine 2: "milk tea"'],
    ['Map','Map','Each machine emits a pair for every word.','Har machine har word ka pair nikalti hai.','1: (tea,1) (milk,1) (tea,1)\n2: (milk,1) (tea,1)'],
    ['Shuffle','Shuffle','Pairs with the same key are brought together.','Same key wale pairs saath aate hain.','tea  -> [1, 1, 1]\nmilk -> [1, 1]'],
    ['Reduce','Reduce','Each list is added up.','Har list jodi jaati hai.','(tea, 3)\n(milk, 2)']]);
  sorter('d-tool',[['Spark'],['BigQuery'],['Airflow'],['Vertex AI']],[
    ['Run SQL over a huge table without managing servers.','Bina server sambhale badi table par SQL.',1,'A serverless warehouse.','Serverless warehouse.'],
    ['Run extract, clean and train every night in order, with retries.','Har raat extract, clean, train kram mein, retry ke saath.',2,'A scheduler of task graphs.','Task graphs ka scheduler.'],
    ['Transform terabytes in memory on a cluster with Python.','Cluster par Python se terabytes memory mein badlo.',0,'Distributed processing.','Distributed processing.'],
    ['Deploy a trained model to a managed endpoint and monitor it.','Trained model managed endpoint par deploy aur monitor.',3,'The model platform of GCP.','GCP ka model platform.']]);
})();
