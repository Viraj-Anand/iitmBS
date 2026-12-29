module.exports={mem:{layers:'[[Each layer adds its own header; the receiver peels them off bottom to top. ~~ Har layer apna header jodta hai; receiver unhe neeche se upar hataata hai.]]',packet:'[[TCP header length = data offset times 4, in bytes. ~~ TCP header length = data offset times 4, bytes mein.]]'},
sheet:[['[[The stack ~~ Stack]]',[
['Application','[[HTTP, DNS ~~ HTTP, DNS]]','=\\text{requests, pages}','layers','layers'],
['Transport','[[TCP, UDP ~~ TCP, UDP]]','=\\text{process to process}','layers','layers'],
['Network','[[IP ~~ IP]]','=\\text{path across networks}','layers','layers'],
['Link','[[Ethernet, Wi-Fi ~~ Ethernet, Wi-Fi]]','=\\text{one physical hop}','layers','layers'],
['TCP header length','[[from data offset ~~ data offset se]]','=\\text{data offset}\\times4','packet','packet']]]],
mistakes:['[[Treating the data offset field as a byte count directly, instead of multiplying by 4. ~~ Data offset field ko seedha byte count maan lena, 4 se guna kiye bina.]]','[[Mixing up which protocol belongs to which layer, especially DNS (application, not network). ~~ Kaunsa protocol kis layer ka hai, khaaskar DNS (application, network nahi), ulatna.]]']};
