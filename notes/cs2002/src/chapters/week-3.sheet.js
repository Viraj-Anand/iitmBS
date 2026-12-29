const mem={
 quick:'[[Pivot to its place, then the two sides. ~~ Pivot apni jagah, phir dono taraf.]]',
 stable:'[[Stable means equal keys keep their order. ~~ Stable matlab barabar keys ka kram wahi.]]',
 lists:'[[Array jumps, list walks. ~~ Array koodta hai, list chalti hai.]]',
 hash:'[[Constant on average, never promised in the worst case. ~~ Average constant, worst case ka wada nahi.]]',
 stack:'[[Stack: last in, first out. Queue: first in, first out. ~~ Stack: last in, first out. Queue: first in, first out.]]'};
module.exports={mem,sheet:[['Sorting',[
 ['Quicksort','[[fast in practice ~~ practice mein tez]]','=average n log n, worst n²','quick','quick'],
 ['Stability','[[sort on two keys ~~ do key par sort]]','=merge, insertion stable','stable','compare']]],
 ['Structures',[
 ['Linked list','[[cheap insert at a node ~~ node par sasta insert]]','=access O(n), insert O(1)','lists','lists'],
 ['Dictionary','[[lookup by key ~~ key se dhoondo]]','=average O(1)','hash','dicts'],
 ['Stack and queue','[[order of service ~~ seva ka kram]]','=LIFO, FIFO','stack','stacks']]]],
mistakes:['[[Calling quicksort n log n in the worst case. ~~ Quicksort ko worst case mein n log n kehna.]]','[[Using pop(0) as a fast dequeue. ~~ pop(0) ko tez dequeue samajhna.]]','[[Using a list as a dictionary key. ~~ List ko dictionary key banana.]]']};
