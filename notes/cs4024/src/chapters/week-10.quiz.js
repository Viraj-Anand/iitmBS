const {networkOf,sameSubnet}=require('../q.js');
module.exports=({group,num,mc})=>{
mc('subnet','[[A /26 subnet has how many usable host addresses? ~~ /26 subnet mein kitne usable host addresses hote hain?]]',[
 ['62',1,'Right: 2^6=64 total, minus network and broadcast = 62.'],
 ['64',0,'That is the total, before removing the network and broadcast addresses.'],
 ['32',0,'That would be a /27, not a /26.'],
 ['6',0,'6 is the number of host bits, not the usable address count.']],
 '[[How many host bits does /26 leave? ~~ /26 kitne host bits chhodta hai?]]','[[32-26=6 host bits, giving 2^6=64 total addresses. ~~ 32-26=6 host bits, 2^6=64 total addresses.]]');
group('[[Working with addresses ~~ Addresses ke saath kaam]]');
num('Last octet of the network address','subnet',[['192.168.1.130',26],['10.0.0.70',27],['172.16.5.200',25]],(ip,prefix)=>{const last=networkOf(ip,prefix)&255;return{q:`[[For ${ip}/${prefix}, the network address shares its first three octets with ${ip}. What is its last octet? ~~ ${ip}/${prefix} ke liye, network address ke pehle teen octets ${ip} jaise hain. Uska last octet kya hai?]]`,a:last,
 w:[],h:'[[AND the address with the mask - clear all the host bits to 0. ~~ Address ko mask se AND karo - sab host bits ko 0 kar do.]]',s:`<p>Network address last octet = ${last}.</p>`}});
mc('cidr','[[CIDR mainly helps the internet by... ~~ CIDR internet ki madad mukhya roop se kaise karta hai...]]',[
 ['letting several small blocks be advertised as one larger aggregated route',1,'Right: route aggregation keeps core routing tables smaller.'],
 ['making every subnet exactly a /24',0,'CIDR allows any prefix length, not a fixed one.'],
 ['removing the need for subnet masks',0,'CIDR still uses prefix lengths/masks, just flexible ones.'],
 ['encrypting IP headers',0,'CIDR is about address allocation and routing, not encryption.']],
 '[[What did classful addressing waste? ~~ Classful addressing kya barbaad karta tha?]]','[[Huge chunks of address space, since classes A/B/C only came in a few fixed sizes. ~~ Address space ka bada hissa, kyunki classes A/B/C sirf kuch fixed sizes mein aate the.]]');
num('Same subnet?','cidr',[['10.0.0.5','10.0.0.200',24],['10.0.0.5','10.0.1.5',24],['192.168.4.10','192.168.4.200',25]],(a,b,prefix)=>{const same=sameSubnet(a,b,prefix);return{q:`[[Are ${a} and ${b} on the same /${prefix} subnet? Answer 1 for yes, 0 for no. ~~ Kya ${a} aur ${b} ek hi /${prefix} subnet par hain? Haan ke liye 1, nahi ke liye 0 likho.]]`,a:same?1:0,
 w:[],h:'[[AND both addresses with the mask and compare the results. ~~ Dono addresses ko mask se AND karo aur result compare karo.]]',s:`<p>${same?'Yes - same masked network.':'No - different masked network.'}</p>`}});
};
