sorter('d-goods',[['Private'],['Club'],['Common resource'],['Public']],[
 ['A street light','Street light',3,'Non-rival and nobody can be shut out.','Non-rival aur kisi ko rok nahi sakte.'],
 ['Groundwater in a village','Gaon ka groundwater',2,'Rival, but hard to exclude.','Rival, par rokna mushkil.'],
 ['A paid online course','Paid online course',1,'One more viewer costs nothing, but access can be blocked.','Ek aur viewer free, par access roka ja sakta hai.'],
 ['A plate of biryani','Biryani ki plate',0,'Rival and excludable.','Rival aur excludable.'],
 ['A crowded free public road','Bheed wali free sadak',2,'Each car slows the others and entry is free.','Har gaadi doosron ko dheema karti hai aur entry free.']]);
calc('d-network',[['n','Users','Users',2,100,1,10]],v=>({rows:[[['Users','Users'],v.n],[['Possible pairs','Possible jodiyan'],v.n*(v.n-1)/2]],say:['Users grow in a line, connections much faster. That is why a big network is hard to leave.','Users seedhe badhte hain, connections bahut tez. Isliye bada network chhodna mushkil.']}));
