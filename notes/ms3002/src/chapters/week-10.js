sorter('d-seg',[['Geographic'],['Demographic'],['Psychographic'],['Behavioural']],[
 ['Lives in a town with under one lakh people','Ek lakh se kam aabadi wale town mein rehta hai',0,'Place is geography.','Jagah geography hai.'],
 ['Buys coffee every week','Har hafte coffee khareedta hai',3,'Frequency is behaviour.','Frequency behaviour hai.'],
 ['Believes in living simply','Saadgi se jeene mein vishwas',2,'A value is psychographic.','Value psychographic hai.'],
 ['Married with a young child','Shaadishuda, chhota bachcha',1,'Family stage is demographic.','Family stage demographic hai.'],
 ['Sticks to one toothpaste brand','Ek hi toothpaste brand',3,'Loyalty is behaviour.','Loyalty behaviour hai.']]);
calc('d-journey',[['c','% who consider us first','% jo pehle humein sochte hain',5,100,5,60],['e','% of them we survive evaluation with','Unme evaluation mein bache %',5,100,5,30],['b','% of them who buy','Unme khareedne wale %',5,100,5,70],['l','% of buyers who come back','Buyers mein wapas aane wale %',5,100,5,50]],v=>{const a=1000*v.c/100,b=a*v.e/100,c=b*v.b/100,d=c*v.l/100,st=[['consideration','consideration',v.c],['evaluation','evaluation',v.e],['purchase','kharidari',v.b],['loyalty','loyalty',v.l]],w=st.reduce((p,q)=>q[2]<p[2]?q:p);
  return{rows:[['Consider',Math.round(a)],['After evaluation',Math.round(b)],['Buy',Math.round(c)],['Return',Math.round(d)]],say:[`The weakest stage is ${w[0]}. Work there first.`,`Sabse kamzor stage ${w[1]} hai. Pehle wahan kaam karo.`]}});
