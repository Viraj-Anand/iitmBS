module.exports=({group,mcq,mc})=>{
mc('basics','[[Why does a packet-switched router need buffers? ~~ Packet-switched router ko buffers kyun chahiye?]]',[
 ['bursts of packets from independent sources can arrive at the same instant and must wait their turn',1,'Right: without somewhere to wait, such a burst would simply be dropped.'],
 ['buffers are only needed to store a device\u2019s MAC address',0,'A MAC address is a fixed property of the hardware, not something stored in a traffic buffer.'],
 ['buffers replace the need for an IP address',0,'Buffers and addressing solve completely different problems.'],
 ['circuit-switched networks need buffers, but packet-switched ones do not',0,'It is the other way around: packet switching is exactly where bursty arrivals need buffering.']],
 '[[What happens to a packet that arrives while the link is busy sending an earlier one? ~~ Link busy ho aur packet aa jaaye to uska kya hota hai?]]','[[It waits in a buffer; if the buffer is full too, it is dropped. ~~ Ye buffer mein ruk jaata hai; buffer bhi full ho to drop ho jaata hai.]]');
};
