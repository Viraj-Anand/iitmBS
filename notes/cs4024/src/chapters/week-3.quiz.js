module.exports=({group,num,mcq,mc})=>{
mc('delay','[[Which delay is usually the smallest of the four, and often ignored in simple problems? ~~ Chaaron mein se kaunsa delay aksar sabse chhota hota hai, aur simple sawaalon mein chhod diya jaata hai?]]',[
 ['processing delay',1,'Right: reading a header and deciding where to send a packet is normally very fast.'],
 ['propagation delay',0,'Propagation delay depends on physical distance and is often significant over long links.'],
 ['transmission delay',0,'Transmission delay depends on packet size and link rate, and can be sizeable for slow links.'],
 ['queueing delay',0,'Queueing delay is exactly the one that can grow large under traffic, not a reliably small one.']],
 '[[Which one has nothing to do with distance, speed or traffic? ~~ Inme se kaunsa distance, speed ya traffic se kuch lena dena nahi rakhta?]]','[[Processing delay is about a router\u2019s own decision-making speed. ~~ Processing delay router ke apne faisla lene ki speed ke baare mein hai.]]');
group('[[Computing delays ~~ Delays nikalna]]');
num('Propagation delay','delay',[[1200,2],[900,3],[2000,2]],(km,c)=>{const speed=c*1e8,a=+((km*1000/speed)*1000).toFixed(2);return{q:`[[A host sends a packet ${km} km away. The signal travels at ${c}\u00d710^8 m/s. What is the one-way propagation delay, in milliseconds? ~~ Host ${km} km door packet bhejta hai. Signal ${c}\u00d710^8 m/s se chalta hai. One-way propagation delay, milliseconds mein, kya hai?]]`,a,tol:.03,
 w:[],h:'[[propagation delay = distance / speed, with distance in metres. ~~ propagation delay = distance / speed, distance metres mein.]]',s:`<p>${km*1000} m / (${c}\u00d710^8 m/s) = ${(km*1000/speed)*1000} ms \u2248 ${a} ms.</p>`}});
num('RTT from one-way latency','delay',[[15],[20],[12]],ms=>{const a=ms*2;return{q:`[[The one-way latency between two hosts is measured at ${ms} ms, and the path is symmetric with no extra processing delay. What is the round-trip time, in milliseconds? ~~ Do hosts ke beech one-way latency ${ms} ms mapi gayi, aur path symmetric hai bina extra processing delay ke. Round-trip time, milliseconds mein, kya hai?]]`,a,
 w:[[ms,'RTT is a round trip, there and back, not just one way.']],h:'[[RTT is roughly twice the one-way latency on a symmetric path. ~~ RTT, symmetric path par, taqreeban one-way latency ka double hai.]]',s:`<p>${ms} \u00d7 2 = ${a} ms.</p>`}});
num('Transmission delay','delay',[[2000,5],[1000,8],[4000,4]],(bits,mbps)=>{const a=+(bits/(mbps*1e6)*1000).toFixed(3);return{q:`[[A node transmits a packet of size ${bits} bits at a link rate of ${mbps} Mbps. What is the transmission delay, in milliseconds? ~~ Node ${bits} bits ka packet ${mbps} Mbps rate se transmit karta hai. Transmission delay, milliseconds mein, kya hai?]]`,a,tol:.01,
 w:[],h:'[[transmission delay = packet size / link rate. ~~ transmission delay = packet size / link rate.]]',s:`<p>${bits} / (${mbps}\u00d710^6) = ${a} ms.</p>`}});
};
