const mem={
 trees:'[[n vertices, n − 1 edges, no cycle. ~~ n vertices, n − 1 edges, cycle nahi.]]',
 traversal:'[[Pre: root first. In: in the middle. Post: last. ~~ Pre: root pehle. In: beech mein. Post: aakhir.]]',
 spanning:'[[All vertices, just enough edges. ~~ Saare vertices, bas zaroori edges.]]',
 groups:'[[Closed, associative, identity, inverse. ~~ Closed, associative, identity, inverse.]]',
 morphisms:'[[Sizes of subgroups divide the size of the group. ~~ Subgroup ka size group ke size ko divide karta hai.]]'};
module.exports={mem,sheet:[['[[Trees and groups ~~ Trees aur groups]]',[
 ['Tree edges','n vertices','n-1','trees','trees'],
 ['Full m-ary','[[i inner ~~ i inner]]','n=mi+1,\\ l=(m-1)i+1','trees','trees'],
 ['Leaves','[[height h ~~ height h]]','l\\le m^h','trees','trees'],
 ['Cayley','K_n','n^{n-2}','spanning','spanning'],
 ['Order','in Z_n','n/\\gcd(a,n)','morphisms','morphisms'],
 ['Homomorphism','[[rule ~~ niyam]]','f(a*b)=f(a)\\circ f(b)','morphisms','morphisms']]]],
mistakes:['[[Counting all vertices when the leaves are asked. ~~ Leaves pooche to saare vertices ginna.]]','[[Forgetting to check that the set is closed. ~~ Closed jaanchna bhoolna.]]','[[Mixing up the order of an element with the element. ~~ Element aur uske order ko mila dena.]]']};
