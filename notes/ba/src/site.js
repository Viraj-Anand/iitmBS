// Everything that belongs to one site. key: short prefix for what the browser remembers (theme, progress), different for every site.
module.exports={
 name:'Business Analytics',key:'ba',
 desc:'Interactive notes on business analytics: charts, distributions, chi-square tests, Bayes, demand and pricing, linear programming, regression, logistic regression, DEA and conjoint analysis.',
 intro:'Every number leads to a decision. Move a price, a limit or a weight, and see what it does.',
 weeks:[[1,['charts']],[2,['dist','gof']],[3,['assoc','bayes']],[4,['demand','slr']],[5,['price','lp','slr:loglog|Log-log regression']],[6,['mlr','path']],[7,['logit','cutoff']],[8,['frontier','dea']],[9,['improve']],[10,['ideal']],[11,['ideal:solve|The ideal point as a linear program','worth']],[12,['choose']]],
 beyond:['share'],
 links:[['Weeks','#chapters'],['Practice run','run.html'],['Cheat sheet','cheat-all.html']],
 problems:[]};
