module.exports={mem:{tuple:'[[Only the full four-tuple, both IPs and both ports, is guaranteed unique. ~~ Sirf poora four-tuple, dono IPs aur dono ports, guarantee unique hai.]]',checksum:'[[Add with carry wraparound, then complement the sum. ~~ Carry wraparound ke saath jodo, phir sum ka complement lo.]]'},
sheet:[['[[TCP connections ~~ TCP connections]]',[
['Four-tuple','[[unique id ~~ unique id]]','=(\\text{srcIP,dstIP,srcPort,dstPort})','tuple','tuple'],
['Checksum','[[sender ~~ sender]]','=\\overline{\\text{sum of words}}','checksum','checksum'],
['Check on receive','[[no error ~~ error nahi]]','=\\text{sum of words + checksum}=\\text{all 1s}','checksum','checksum']]]],
mistakes:['[[Thinking the destination IP and port alone identify a connection. ~~ Ye sochna ki sirf destination IP aur port hi connection pehchaante hain.]]','[[Forgetting to wrap a carry back into the sum before complementing. ~~ Complement karne se pehle carry ko sum mein wapas jodna bhool jaana.]]']};
