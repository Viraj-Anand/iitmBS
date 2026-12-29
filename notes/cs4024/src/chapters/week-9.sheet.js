module.exports={mem:{cwnd:'[[Slow start doubles cwnd every RTT until ssthresh; past it, +1 MSS per RTT. ~~ Slow start har RTT mein cwnd double karta hai ssthresh tak; uske baad, +1 MSS har RTT.]]',reno:'[[3 dup ACKs: ssthresh=cwnd/2, cwnd drops to that. Timeout: cwnd drops to 1. ~~ 3 dup ACKs: ssthresh=cwnd/2, cwnd wahin girta hai. Timeout: cwnd 1 tak girta hai.]]'},
sheet:[['[[Congestion control ~~ Congestion control]]',[
['Slow start','[[below ssthresh ~~ ssthresh se neeche]]','\\text{cwnd}\\mathrel{*}=2\\text{ per RTT}','cwnd','cwnd'],
['Congestion avoidance','[[above ssthresh ~~ ssthresh se upar]]','\\text{cwnd}\\mathrel{+}=1\\text{ MSS per RTT}','cwnd','cwnd'],
['3 duplicate ACKs (Reno)','[[fast retransmit ~~ fast retransmit]]','\\text{ssthresh}=\\text{cwnd}/2,\\ \\text{cwnd}=\\text{ssthresh}','reno','reno'],
['Timeout','[[harsher signal ~~ zyada sakht sanket]]','\\text{cwnd}=1\\text{ MSS, restart slow start}','reno','reno']]]],
mistakes:['[[Treating a timeout the same as three duplicate ACKs - a timeout resets cwnd to 1, dup ACKs only halve it. ~~ Timeout ko teen duplicate ACKs jaisa maan lena - timeout cwnd ko 1 tak reset karta hai, dup ACKs sirf aadha karte hain.]]']};
