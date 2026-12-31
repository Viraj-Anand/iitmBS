// Everything that belongs to one site. key: short prefix for what the browser remembers (theme, progress), different for every site.
module.exports={
 name:'MLOps',key:'mlops',
 desc:'Interactive notes on machine learning operations: data, versioning, CI/CD, deployment, monitoring, security, governance and LLMOps.',
 intro:'How a model gets from a notebook to real users, and stays right once it is there. Each station is a chapter with demos and questions.',
 weeks:[[1,['mlops']],[2,['data','dvc']],[3,['features']],[4,['git','ci']],[5,['lifecycle','tuning']],[6,['serving','k8s']],[7,['monitoring','optimisation']],[8,['security']],[9,['drift','fairness','explain']],[10,['llm-build']],[11,['llm-prod']],[12,['beyond']]],
 links:[['Problems','#problems'],['Weeks','#chapters'],['Revision','revision.html']],
 problems:[['Great in the test, bad from the first hour','features:skew'],['Fine for months, and now it gets worse','drift:three'],['Everything is green, but users complain','monitoring:silent'],['The new version is bad. How do I go back?','lifecycle:alias'],['Nobody knows which data trained this model','lifecycle:whole'],
  ['A password is in the public repository','git:leaked'],['One answer in a hundred takes seconds','monitoring:percentiles'],['A customer asks why he was refused','explain:audience'],['The chatbot invents facts','llm-prod:verify'],['The token bill has tripled','llm-prod:levers']]};
