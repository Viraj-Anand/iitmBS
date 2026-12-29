const mem={
 basics:'[[Degree sum is twice the edges. ~~ Degree jod = edges ka dugna.]]',
 connect:'[[Distance is the shortest path length. ~~ Doori sabse chhota path.]]',
 trees:'[[Connected, acyclic, n - 1 edges. ~~ Connected, acyclic, n - 1 edges.]]',
 matrix:'[[Powers of A count walks. ~~ A ki power walks ginti.]]',
 colour:'[[Bipartite means 2 colours and no odd cycle. ~~ Bipartite matlab 2 rang, odd cycle nahi.]]',
 sperner:'[[Odd number of rainbow triangles. ~~ Teeno rang wale triangles odd.]]'};
module.exports={mem,sheet:[['Graphs',[
 ['Handshake','[[degrees ~~ degrees]]','\\sum\\deg=2|E|','basics','basics'],
 ['Distance','[[paths ~~ paths]]','=shortest path','connect','connect'],
 ['Tree','[[acyclic ~~ acyclic]]','|E|=n-1','trees','trees'],
 ['Walks','[[matrix ~~ matrix]]','(A^k)_{ij}','matrix','matrix'],
 ['Chromatic','[[colouring ~~ colouring]]','\\chi(K_n)=n','colour','colour'],
 ['Sperner','[[triangulation ~~ triangulation]]','=odd count','sperner','sperner']]]],
mistakes:['[[Forgetting to halve the degree sum. ~~ Degree jod aadha karna bhoolna.]]','[[Saying a walk and a path are the same. ~~ Walk aur path ko ek kehna.]]','[[Assuming 2 colours for every cycle. ~~ Har cycle ko 2 rang.]]']};
