(()=>{
  sorter('d-model',[['IaaS'],['PaaS'],['SaaS']],[
    ['A bare virtual machine where you install everything.','Khaali virtual machine jahan sab khud install karo.',0,'Only hardware is managed for you.','Sirf hardware sambhala hua hai.'],
    ['A managed Spark service where you submit your job.','Managed Spark service jahan job submit karo.',1,'The platform is run for you, the code is yours.','Platform unka, code tumhara.'],
    ['A web email account.','Web email account.',2,'A finished product.','Bana-banaya product.'],
    ['A block disk attached to your own server.','Apne server se juda block disk.',0,'Raw infrastructure.','Kaccha infrastructure.'],
    ['A serverless function service.','Serverless function service.',1,'You bring only code.','Sirf code laate ho.'],
    ['An online document editor.','Online document editor.',2,'You just use it.','Bas use karte ho.']]);
  sorter('d-native',[['Scalability'],['Resilience'],['Observability'],['Manageability']],[
    ['Traffic doubles and response time doubles because only one copy can run.','Traffic double to response time double, kyunki ek hi copy chal sakti hai.',0,'It cannot grow.','Badh nahi sakta.'],
    ['One machine dies and the whole service is down until a person restarts it.','Ek machine mari aur service tab tak band jab tak koi restart na kare.',1,'It does not survive failure.','Fail hone par nahi bachta.'],
    ['It scales and recovers, but nobody can tell why it is slow: no logs or metrics.','Scale aur recover hota hai, par dheema kyun hai pata nahi: logs metrics nahi.',2,'You cannot see inside.','Andar dikhta nahi.'],
    ['Changing one setting needs rebuilding and redeploying by hand on every machine.','Ek setting badalne ko har machine par haath se dobara deploy.',3,'It is hard to control.','Control karna mushkil.']]);
})();
