const mem={
 self:'[[Dot, scale, softmax, mix values. ~~ Dot, scale, softmax, values milao.]]',
 mask:'[[Decoder looks only back. ~~ Decoder sirf peeche.]]',
 multi:'[[Head width d over h. ~~ Head width d bataa h.]]',
 position:'[[Even sine, odd cosine, added to embeddings. ~~ Even sine, odd cosine, embedding mein jodo.]]',
 bertgpt:'[[BERT understands both ways; GPT writes left to right. ~~ BERT dono taraf; GPT baayein se daayein.]]'};
module.exports={mem,sheet:[['Transformer',[
 ['Attention','[[mixing ~~ milana]]','\\text{softmax}(QK^T/\\sqrt{d_k})V','self','self'],
 ['Mask','[[decoder ~~ decoder]]','-\\infty\\ \\text{for future}','mask','mask'],
 ['Heads','[[split ~~ baantna]]','d_k=d/h','multi','multi'],
 ['Position','[[order ~~ kram]]','\\sin,\\cos','position','position'],
 ['Models','[[encoder or decoder ~~ encoder ya decoder]]','=BERT, GPT','bertgpt','bertgpt']]]],
mistakes:['[[Taking K and V from the decoder in cross attention. ~~ Cross attention mein K V decoder se.]]','[[Saying more heads add width. ~~ Zyada heads se width badhna kehna.]]','[[Calling GPT bidirectional. ~~ GPT ko bidirectional kehna.]]']};
