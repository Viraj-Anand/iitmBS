const mem={
 attention:'[[Dot, scale, softmax, mix. ~~ Dot, scale, softmax, milao.]]',
 mask:'[[Future scores become minus infinity. ~~ Future scores minus infinity.]]',
 heads:'[[Heads split the width; totals stay. ~~ Heads width baantte hain; total wahi.]]',
 decode:'[[Best k of all extensions, by summed log probability. ~~ Saare extensions mein best k, log probability ke jod se.]]'};
module.exports={mem,sheet:[['Transformer',[
 ['Attention','[[mix values ~~ values milao]]','\\text{softmax}(QK^T/\\sqrt{d_k})V','attention','attention'],
 ['Mask','[[decoder ~~ decoder]]','score_{ij}=-\\infty\\ (j>i)','mask','mask'],
 ['Parameters','[[no bias ~~ bina bias]]','4d^2','heads','heads'],
 ['Position','[[order ~~ kram]]','\\sin,\\cos\\ \\text{of}\\ pos/10000^{2i/d}','[[Added to the embedding. ~~ Embedding mein judta.]]','position'],
 ['Residual','[[stability ~~ sthirta]]','y=x+F(x)','[[Layer norm keeps scale. ~~ Layer norm scale rakhta.]]','block'],
 ['Beam','[[decoding ~~ decoding]]','\\sum\\ln p','decode','decode']]]],
mistakes:['[[Forgetting to divide by root d_k. ~~ root d_k se bhaag bhoolna.]]','[[Keeping future positions in the softmax. ~~ Softmax mein future positions rakhna.]]','[[Multiplying parameters by the number of heads. ~~ Parameters ko heads se guna.]]']};
