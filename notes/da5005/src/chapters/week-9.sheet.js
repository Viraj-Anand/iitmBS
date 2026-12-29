const mem={
 teacher:'[[Feed the true previous word in training. ~~ Training mein asli pichhla shabd.]]',
 beam:'[[Keep k best of k times V; no guarantee. ~~ k x V mein best k; guarantee nahi.]]',
 sample:'[[Low T sharp, high T flat. ~~ Kam T teekha, zyada T chapta.]]',
 speed:'[[Draft proposes, large model verifies. ~~ Draft sujhaaye, bada jaanche.]]'};
module.exports={mem,sheet:[['Decoding',[
 ['Teacher forcing','[[training ~~ training]]','=true previous token','teacher','teacher'],
 ['Beam','[[search ~~ search]]','\\sum\\log p','beam','beam'],
 ['Temperature','[[randomness ~~ randomness]]','e^{z/T}','sample','sample'],
 ['Speculative','[[speed ~~ speed]]','=draft and verify','speed','speed']]]],
mistakes:['[[Keeping one child per beam. ~~ Har beam ka ek bachcha rakhna.]]','[[Saying high temperature gives safer text. ~~ Zyada temperature ko surakshit kehna.]]','[[Expecting teacher forcing at test time. ~~ Test par teacher forcing sochna.]]']};
