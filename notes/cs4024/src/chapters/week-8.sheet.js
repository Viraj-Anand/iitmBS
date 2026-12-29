module.exports={mem:{buffer:'[[Advertised window = free buffer space right now, reported in every ACK. ~~ Advertised window = abhi ki free buffer space, har ACK mein batayi jaati hai.]]'},
sheet:[['[[Flow control ~~ Flow control]]',[
['Advertised window','[[free space ~~ khaali jagah]]','=\\text{buffer}-\\text{unread data}','buffer','buffer'],
['Buffer fills at','[[net rate ~~ net rate]]','=\\text{send rate}-\\text{read rate}','buffer','buffer'],
['Max throughput (no congestion)','[[window / RTT ~~ window / RTT]]','=\\dfrac{\\text{window}}{\\text{RTT}}','buffer','buffer']]]],
mistakes:['[[Using the sender\u2019s rate alone to find when the buffer fills, instead of the net rate. ~~ Buffer bharne ka waqt nikalte waqt sirf sender ki rate use karna, net rate ki jagah.]]','[[Forgetting to convert RTT to seconds before dividing the window by it. ~~ Window ko RTT se baantne se pehle RTT ko seconds mein badalna bhool jaana.]]']};
