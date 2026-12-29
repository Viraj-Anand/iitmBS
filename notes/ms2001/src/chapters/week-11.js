panel("d-ab",[["n","visitors per version",500,20000,500,1000],["a","conversion A %",2,10,.5,5],["b","conversion B %",2,10,.5,6]],({n,a,b})=>{const pa=a/100,pb=b/100,p=(pa+pb)/2,se=Math.sqrt(2*p*(1-p)/n),z=(pb-pa)/se;
 return[[kitTable([L("measure","maap"),L("value","value")],[[L("lift %","lift %"),fx((pb-pa)/pa*100,1)],["z",fx(z,2)]])],Math.abs(z)>1.96?"At the usual 5% level this gap is unlikely to be luck alone.":"This gap could easily be luck. More visitors would be needed to tell.",Math.abs(z)>1.96?"5% level par ye gap sirf kismat hone ki sambhavna kam hai.":"Ye gap kismat bhi ho sakta hai. Pata karne ko zyada visitor chahiye."]});
sorter("d-clean",[["Duplicate","Duplicate"],["Missing","Khaali"],["Impossible","Asambhav"],["Wrong category","Galat category"]],[
 ["Order 1042 appears twice with the same time and amount","Order 1042 wahi samay aur raashi ke saath do baar",0,"the same event is counted twice.","ek ghatna do baar gini."],
 ["Price cell is blank","Price cell khaali hai",1,"there is no value.","koi value hi nahi."],
 ["Quantity is minus 3 for a normal sale","Aam bikri mein quantity minus 3",2,"a normal sale cannot be negative.","aam bikri negative nahi ho sakti."],
 ["A bottle of juice is listed under Furniture","Juice ki bottle Furniture mein",3,"the label does not fit the item.","label item se mel nahi khaata."]]);
