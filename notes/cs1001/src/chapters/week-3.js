trace('d-two',['pass 1: sum = 0, n = 0','  add each card: sum, n','avg = sum / n','pass 2: above = 0','  if (X.marks > avg) above = above + 1'],snap=>{
  const M=[40,90,70,60,90];let sum=0,n=0;snap(0,{sum,n});for(const x of M){sum+=x;n++;snap(1,{card:x,sum,n})}const avg=sum/n;snap(2,{sum,n,avg});let above=0;snap(3,{avg,above});for(const x of M){if(x>avg)above++;snap(4,{card:x,avg,above})}});
trace('d-proc',['Procedure fee(age)','  if (age < 12) return(50)','  return(120)','total = 0','for each a in [8, 30, 11, 45]','  total = total + fee(a)'],snap=>{
  let total=0;snap(3,{total});for(const a of [8,30,11,45]){snap(4,{a,total});snap(0,{age:a});snap(1,{age:a});const f=a<12?50:120;if(a>=12)snap(2,{age:a});total+=f;snap(5,{a,returned:f,total})}});
