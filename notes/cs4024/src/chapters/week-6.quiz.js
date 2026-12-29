const {checksum}=require('../q.js');
module.exports=({group,num,mcq,mc})=>{
mc('tuple','[[A TCP connection uses source IP, destination IP, source port and destination port. Which single one of these, by itself, uniquely identifies a connection? ~~ TCP connection source IP, destination IP, source port aur destination port use karta hai. Inme se akela kaunsa connection ko uniquely pehchaanta hai?]]',[
 ['none of them alone; only all four together do',1,'Right: a server\u2019s IP and port are shared by every client connected to it; only the full four-tuple is unique.'],
 ['the destination port alone',0,'Many different clients can connect to the same destination port at once.'],
 ['the source IP alone',0,'One client machine can have several connections open to different servers or ports.'],
 ['the destination IP alone',0,'A server can host many simultaneous connections, so its IP alone cannot tell them apart.']],
 '[[Could two different connections share any three of the four values? ~~ Kya do alag connections in chaar mein se teen share kar sakti hain?]]','[[Yes, easily; only all four together are guaranteed unique. ~~ Haan, aasani se; sirf chaaron saath hi unique guarantee hain.]]');
group('[[Computing a checksum ~~ Checksum nikalna]]');
num('One\u2019s complement checksum','checksum',[[[0x1234,0x5678]],[[0xABCD,0x1234,0x5678]],[[0xFFFF,0x0001]]],words=>{const a=checksum(words);return{q:`[[Compute the one's-complement checksum for these 16-bit words (in hexadecimal): ${words.map(w=>'0x'+w.toString(16).toUpperCase()).join(', ')}. Give your answer as a decimal number. ~~ In 16-bit words (hex mein) ka one's-complement checksum nikalo: ${words.map(w=>'0x'+w.toString(16).toUpperCase()).join(', ')}. Jawab decimal number mein do.]]`,a,
 w:[],h:'[[Add with carry wraparound, then take the one\u2019s complement (flip every bit) of the sum. ~~ Carry wraparound ke saath jodo, phir sum ka one\u2019s complement (har bit palto) lo.]]',s:`<p>Checksum = 0x${a.toString(16).toUpperCase()} = ${a} in decimal.</p>`}});
};
