(()=>{
  walk('d-parse',[
   ['Start','Shuruaat','Stack holds ROOT, buffer holds the sentence.','Stack mein ROOT, buffer mein vaakya.','stack [ROOT]        buffer [she, reads, books]'],
   ['SHIFT twice','Do SHIFT','Two words move to the stack.','Do shabd stack mein.','stack [ROOT, she, reads]   buffer [books]'],
   ['LEFTARC','LEFTARC','The word under the top depends on the top.','Top ke neeche wala top par nirbhar.','arc reads -> she (subject)\nstack [ROOT, reads]'],
   ['SHIFT','SHIFT','Bring in the object.','Object lao.','stack [ROOT, reads, books]   buffer []'],
   ['RIGHTARC','RIGHTARC','The top depends on the word below it.','Top neeche wale par nirbhar.','arc reads -> books (object)\nstack [ROOT, reads]'],
   ['RIGHTARC','RIGHTARC','ROOT takes the verb. Six actions for three words.','ROOT verb ko leta hai. Teen shabd, chhe actions.','arc ROOT -> reads\nstack [ROOT]']]);
  calc('d-las',[['words',10,500,10,100],['correct head',0,500,5,90],['correct label',0,500,5,95],['both correct',0,500,5,85]],([n,h,l,b])=>Math.max(h,l)>n||b>Math.min(h,l)||b<h+l-n?{note:L('These counts cannot happen together. Adjust them.','Ye ginti saath nahi ho sakti. Badlo.')}:{head:['score','value'],rows:[['UAS',fx(100*h/n,1)+' %'],['LS',fx(100*l/n,1)+' %'],['LAS',fx(100*b/n,1)+' %']],note:L('LAS is the strictest.','LAS sabse sakht.')});
})();
