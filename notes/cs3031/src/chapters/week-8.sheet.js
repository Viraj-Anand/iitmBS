module.exports={mem:{next:'[[All flip-flops move together, from old values. ~~ Saare flip-flops purani values se ek saath.]]',design:'[[For D, the next state is the input. ~~ D mein next state hi input.]]',ms:'[[Master reads high, slave shows on low. ~~ Master high par padhe, slave low par dikhaye.]]'},
sheet:[['[[Sequential design ~~ Sequential design]]',[
['D input','[[design ~~ design]]','D=Q_{n+1}','design','design'],
['JK set','[[0 to 1 ~~ 0 se 1]]','J=1,\\ K=X','design','design'],
['JK reset','[[1 to 0 ~~ 1 se 0]]','J=X,\\ K=1','design','design'],
['State count','[[n flip-flops ~~ n flip-flops]]','\\le 2^n','next','nextstate'],
['Master-slave','[[removes ~~ hataata hai]]','=race around','ms','ms']]]],
mistakes:['[[Updating flip-flops one after another within the same clock edge. ~~ Ek hi edge par flip-flops ko ek ke baad ek badalna.]]','[[Using the characteristic table when the excitation table is needed. ~~ Excitation table ki jagah characteristic table lagana.]]','[[Saying a master-slave JK toggles for J = K = 0. ~~ Master-slave JK ko J = K = 0 par toggle kehna.]]']};
