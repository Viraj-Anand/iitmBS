module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("lloyd","[[Means are 2 and 10. The point 7 goes to ~~ Means 2 aur 10 hain. Point 7 jayega]]",[
 ["[[the mean 10 ~~ mean 10 wale ko]]",1,"Right, it is 3 away against 5."],["[[the mean 2 ~~ mean 2 wale ko]]",0,"That is farther away."],["[[both, half each ~~ dono ko aadha]]",0,"K-means assigns each point to exactly one cluster."]],"[[Which is nearer? ~~ Kaun paas?]]","|7−10| = 3, |7−2| = 5.");
mc("pp","[[In K-means++ a point that is already a centre is picked again with probability ~~ K-means++ mein jo point pehle se centre hai wo dobara chuna jaane ki probability]]",[
 ["0",1,"Right, its distance to the nearest centre is 0."],["1/n",0,"That is uniform sampling."],["1",0,"Its weight is the smallest possible."]],"[[What is D there? ~~ Wahan D kya?]]","D = 0.");
group("[[Lloyd steps ~~ Lloyd ke step]]");
num("One update","kmeans",[[1,2,8,11],[0,4,9,13],[2,3,4,20]],(a,b,c,d)=>{const P=[a,b,c,d],m1=a,m2=b,G=[[],[]];P.forEach(x=>G[Math.abs(x-m1)<=Math.abs(x-m2)?0:1].push(x));const x=+r(G[1].reduce((s,v)=>s+v,0)/G[1].length,3);return{
 q:`<p>[[Points ${a}, ${b}, ${c}, ${d}. Starting means ${m1} and ${m2}. What is the second mean after one iteration? ~~ Points ${a}, ${b}, ${c}, ${d}. Shuruaati means ${m1} aur ${m2}. Ek iteration ke baad doosra mean kya hai?]]</p>`,a:x,
 w:[[+r((a+b+c+d)/4,3),"[[Average only the points assigned to that cluster. ~~ Sirf us cluster ke points ka average lo.]]"],[b,"[[That is the old mean. ~~ Ye purana mean hai.]]"]],h:"Assign, then average.",s:`<p>[[Cluster 2: ~~ Cluster 2: ]]${G[1].join(", ")}, mean ${x}.</p>`}});
num("Objective value","kmeans",[[1,3,8,10],[2,4,11,15],[0,2,7,13]],(a,b,c,d)=>{const x=(a-(a+b)/2)**2+(b-(a+b)/2)**2+(c-(c+d)/2)**2+(d-(c+d)/2)**2;return{
 q:`<p>[[Clusters {${a}, ${b}} and {${c}, ${d}}. Find the K-means objective. ~~ Clusters {${a}, ${b}} aur {${c}, ${d}}. K-means objective nikaalo.]]</p>`,a:x,
 w:[[(b-a)+(d-c),"[[Use squared distances to the mean. ~~ Mean se squared doori lo.]]"]],h:"[[Mean of each, then squared distances. ~~ Har ek ka mean, phir squared doori.]]",s:`<p>${x}.</p>`}});
group("[[Initialisation and theory ~~ Initialisation aur theory]]");
num("K-means++ probability","init",[[0,1,3,6],[0,2,3,5],[0,1,2,7]],(c,a,b,d)=>{const s=a*a+b*b+d*d,x=+r(d*d/s,3);return{
 q:`<p>[[Points ${c}, ${a}, ${b}, ${d}. The first centre is ${c}. Probability that ${d} is the second centre, three decimals? ~~ Points ${c}, ${a}, ${b}, ${d}. Pehla centre ${c}. ${d} ke doosra centre banne ki probability, teen decimal?]]</p>`,a:x,tol:.0011,
 w:[[+r(d/(a+b+d),3),"[[Square the distances. ~~ Dooriyon ka square karo.]]"]],h:"D² over sum of D².",s:`<p>${d*d}/${s} = ${x}.</p>`}});
multiq("Convergence","converge","[[Which are true for Lloyd’s algorithm? ~~ Lloyd algorithm ke liye kya sahi hai?]]",[
 ["[[The objective never increases ~~ Objective kabhi nahi badhta]]",1],["[[It terminates in finitely many steps ~~ Gine chune step mein rukta hai]]",1],["[[It always finds the global minimum ~~ Hamesha global minimum]]",0],["[[Different starts can give different clusters ~~ Alag shuruaat alag clusters de sakti hai]]",1]],"[[Local search. ~~ Local search hai.]]","[[Only a local minimum is promised. ~~ Sirf local minimum ka vaada.]]");
mcq("Shape of regions","converge","[[The boundary between two K-means clusters is ~~ Do K-means clusters ke beech seema hoti hai]]",[
 ["[[a straight hyperplane ~~ seedha hyperplane]]",1,"Right, the perpendicular bisector of the means."],["[[a circle ~~ circle]]",0,"Equal distances to two points form a flat surface."],["[[any curve ~~ koi bhi curve]]",0,"Not without a kernel."]],"[[Points equally far from two means. ~~ Do means se barabar door points.]]","[[It is a hyperplane. ~~ Hyperplane hai.]]");
mcq("Choosing k","choosek","[[Why not choose k by the smallest objective? ~~ k ko sabse chhote objective se kyun na chunein?]]",[
 ["[[It would always pick k equal to n ~~ Hamesha k = n chunega]]",1,"Right, the objective is then 0."],["[[It would always pick k = 1 ~~ Hamesha k = 1]]",0,"k = 1 has the largest objective."],["[[The objective does not depend on k ~~ Objective k par nirbhar nahi]]",0,"It falls as k grows."]],"[[What if each point is alone? ~~ Har point akela ho to?]]","J = 0 at k = n.");
};
