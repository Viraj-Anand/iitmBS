const rec=[["North","Pen",10],["North","Book",30],["South","Pen",20],["South","Book",15],["North","Pen",5],["South","Book",25]];
panel("d-pivot",[["row","rows",[["Region",0],["Item",1]],0],["agg","value",[["Sum",0],["Count",1],["Average",2]],0]],({row:k,agg})=>{const keys=[...new Set(rec.map(x=>x[k]))],cols=[...new Set(rec.map(x=>x[1-k]))];
 const f=L2=>!L2.length?0:agg===0?L2.reduce((t,x)=>t+x[2],0):agg===1?L2.length:fx(L2.reduce((t,x)=>t+x[2],0)/L2.length,1);
 return[[kitTable(["",...cols,L("all","sab")],[...keys.map(a=>[a,...cols.map(c=>f(rec.filter(x=>x[k]===a&&x[1-k]===c))),f(rec.filter(x=>x[k]===a))]),[L("all","sab"),...cols.map(c=>f(rec.filter(x=>x[1-k]===c))),f(rec)]])],"Rows and columns swap when you change the row field. The grand total never depends on the layout.","Row field badalne par rows aur columns badal jaate hain. Grand total layout se nahi badalta."]});
sorter("d-chart",[["Line","Line"],["Histogram","Histogram"],["Scatter","Scatter"],["Bar","Bar"]],[
 ["Monthly revenue for three years","Teen saal ka monthly revenue",0,"time on the axis.","axis par samay."],
 ["How order values are spread","Order value kaise phaili hain",1,"one number cut into bins.","ek number bins mein."],
 ["Does discount go with quantity sold?","Kya discount ke saath bikri badhti hai?",2,"two numbers per point.","har point par do number."],
 ["Sales of six product lines this year","Is saal chhe product line ki sales",3,"separate categories.","alag category."]]);
