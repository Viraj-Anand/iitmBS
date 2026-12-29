module.exports=({group,num,mc})=>{
mc('cwnd','[[In slow start, cwnd roughly... ~~ Slow start mein, cwnd roughly...]]',[
 ['doubles every round trip',1,'Right: exponential growth until ssthresh is reached.'],
 ['adds 1 MSS every round trip',0,'That is congestion avoidance, which happens after ssthresh.'],
 ['stays fixed at 1 MSS',0,'It grows fast in slow start, it does not stay fixed.'],
 ['resets every round trip',0,'No, it keeps growing across round trips.']],
 '[[Why grow so fast at the start? ~~ Shuru mein itni tezi se kyun badhte?]]','[[To find the available bandwidth quickly, without wasting many round trips probing slowly. ~~ Available bandwidth jaldi dhoondhne ke liye, bina kayi round trips dheere probe kiye.]]');
group('[[Working with cwnd ~~ cwnd ke saath kaam]]');
num('Cwnd after N round trips of slow start','cwnd',[[16,3],[32,2],[64,4]],(ssthresh,n)=>{let cwnd=1;for(let i=0;i<n&&cwnd<ssthresh;i++)cwnd=Math.min(ssthresh,cwnd*2);return{q:`[[Starting at cwnd=1 MSS with ssthresh=${ssthresh} MSS, what is cwnd after ${n} round trips of slow start (assuming no loss, cwnd never exceeds ssthresh)? Give the answer in MSS. ~~ cwnd=1 MSS se shuru, ssthresh=${ssthresh} MSS ke saath, ${n} round trips slow start ke baad (loss nahi, cwnd kabhi ssthresh se zyada nahi) cwnd kitna MSS hoga?]]`,a:cwnd,
 w:[],h:'[[Double it each round trip, capped at ssthresh. ~~ Har round trip mein double karo, ssthresh se zyada nahi.]]',s:`<p>cwnd doubles each RTT: 1, 2, 4, ... capped at ${ssthresh}, giving ${cwnd} after ${n} RTTs.</p>`}});
mc('reno','[[On TCP Reno, three duplicate ACKs (fast retransmit) cause... ~~ TCP Reno mein, teen duplicate ACKs (fast retransmit) se hota hai...]]',[
 ['ssthresh = cwnd/2 and cwnd drops to that new ssthresh, continuing in congestion avoidance',1,'Right: this is the gentler, multiplicative-decrease response to a dup-ACK loss.'],
 ['cwnd drops all the way to 1 MSS and slow start restarts',0,'That is the timeout response, a harsher signal.'],
 ['cwnd is left unchanged',0,'No, Reno does react to three duplicate ACKs by cutting cwnd.'],
 ['ssthresh doubles',0,'ssthresh is halved on a loss, not doubled.']],
 '[[Why gentler than a timeout? ~~ Timeout se zyada narm kyun?]]','[[Because later packets are still getting through, so the network is only congested, not broken. ~~ Kyunki baad ke packets abhi bhi pahunch rahe hain, to network sirf congested hai, toota nahi.]]');
num('New cwnd after 3 duplicate ACKs','reno',[[40],[28],[60]],cwnd=>{const ns=Math.round(cwnd/2);return{q:`[[Cwnd is ${cwnd} MSS when three duplicate ACKs arrive. Using TCP Reno's rule (ssthresh=cwnd/2, then cwnd drops to that ssthresh), what is the new cwnd, in MSS? ~~ Cwnd ${cwnd} MSS hai jab teen duplicate ACKs aate hain. TCP Reno ke rule se (ssthresh=cwnd/2, phir cwnd us ssthresh tak girta hai), naya cwnd kitna MSS hoga?]]`,a:ns,
 w:[[cwnd,'That is the old cwnd; Reno halves it on three duplicate ACKs.'],[1,'Dropping to 1 MSS only happens on a timeout, not on three duplicate ACKs.']],h:'[[Halve it - that half becomes both the new ssthresh and the new cwnd. ~~ Aadha karo - wahi aadha naya ssthresh aur naya cwnd dono ban jaata hai.]]',s:`<p>ssthresh = ${cwnd}/2 = ${ns}; cwnd drops to ${ns} MSS.</p>`}});
};
