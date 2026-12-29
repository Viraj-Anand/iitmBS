panel("d-mu",[["p","price of one samosa",5,45,5,20]],({p})=>{const mu=[40,32,25,18,12,7];const n=mu.filter(u=>u>=p).length;const cs=mu.slice(0,n).reduce((t,u)=>t+u-p,0);
 return[[kitTable([L("unit","unit"),L("worth to you","aapke liye keemat"),L("buy?","lein?")],mu.map((u,i)=>[i+1,u,i<n?L("yes","haan"):L("no","nahi")]))],`You buy ${n}. Total gain above what you paid: ${cs}.`,`Aap ${n} loge. Diye paise se upar kul fayda: ${cs}.`]});
sorter("d-ref",[["Both stay fixed","Dono fix"],["Only row moves","Sirf row badle"],["Both can move","Dono badal sakte hain"]],[
 ["$C$2 copied to another cell","$C$2 ko doosri cell mein copy",0,"both parts have a dollar sign.","dono par dollar hai."],
 ["$C2 copied anywhere","$C2 ko kahin bhi copy",1,"the column is frozen, the row is free.","column jama, row khula."],
 ["C2 copied anywhere","C2 ko kahin bhi copy",2,"no dollar sign at all.","koi dollar nahi."],
 ["A tax rate in one cell used by every row","Ek cell ka tax rate har row mein",0,"one shared constant must be fully locked.","saanjha constant poora lock."]]);
