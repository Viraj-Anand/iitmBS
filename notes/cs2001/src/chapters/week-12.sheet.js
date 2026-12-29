const mem={
 steps:'[[Parse, optimise, evaluate. ~~ Parse, optimise, evaluate.]]',
 join:'[[Block nested loop: product plus outer, seeks twice the outer. ~~ Block nested loop: guna plus bahar, seeks bahar ka do guna.]]',
 push:'[[Filter early, join later. ~~ Pehle chhano, baad mein jodo.]]',
 nosql:'[[Flexible and scalable, with weaker guarantees. ~~ Flexible aur scalable, par kam guarantee.]]'};
module.exports={mem,sheet:[['Processing',[
 ['Steps','[[pipeline ~~ pipeline]]','=parser, optimiser, evaluation engine','steps','steps'],
 ['Cost','[[disk work ~~ disk ka kaam]]','b\\,t_T+S\\,t_S','[[b transfers, S seeks. ~~ b transfers, S seeks.]]','steps'],
 ['Nested loop','[[row by row ~~ row-row]]','n_r b_s+b_r,\\ \\ n_r+b_r','[[Transfers, seeks. ~~ Transfers, seeks.]]','cost'],
 ['Block nested loop','[[block by block ~~ block-block]]','b_r b_s+b_r,\\ \\ 2b_r','join','cost'],
 ['Heuristic','[[rewrite ~~ badlo]]','=push selections and projections down','push','optimize'],
 ['NoSQL','[[non relational ~~ non relational]]','=key value, document, column, graph','nosql','nosql']]]],
mistakes:['[[Putting the larger relation outside. ~~ Badi relation bahar rakhna.]]','[[Using rows instead of blocks in the block nested loop formula. ~~ Block formula mein blocks ki jagah rows lagana.]]','[[Thinking optimisation changes the result. ~~ Samajhna ki optimisation result badalta hai.]]']};
