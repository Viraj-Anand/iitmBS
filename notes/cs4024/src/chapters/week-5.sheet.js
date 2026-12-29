module.exports={mem:{sockets:'[[A socket is an IP address and a port together; a connection needs all four, both ends. ~~ Socket ek IP address aur port saath hai; connection ko chaaron chahiye, dono taraf.]]',debug:'[[Connect fails -> not listening. Connects but silent -> never reads or never writes. ~~ Connect fail -> listen nahi ho raha. Connect hota hai par chup -> padhta nahi ya likhta nahi.]]'},
sheet:[['[[Sockets ~~ Sockets]]',[
['Socket','[[one endpoint ~~ ek sira]]','=(\\text{IP},\\text{port})','sockets','sockets'],
['Connection identity','[[all four ~~ chaaron]]','=(\\text{srcIP,srcPort,dstIP,dstPort})','sockets','sockets'],
['Stuck before connecting','[[cause ~~ kaaran]]','=\\text{not listening, or wrong port}','debug','debug'],
['Connected but silent','[[cause ~~ kaaran]]','=\\text{never reads, or never replies}','debug','debug']]]],
mistakes:['[[Thinking a server needs a new port for every client it serves. ~~ Ye sochna ki server ko har client ke liye naya port chahiye.]]','[[Assuming a visible handshake means the application itself is working correctly. ~~ Ye maan lena ki handshake dikhna matlab application khud sahi kaam kar rahi hai.]]']};
