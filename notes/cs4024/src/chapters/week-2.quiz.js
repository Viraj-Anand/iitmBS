module.exports=({group,num,mcq,mc})=>{
mc('layers','[[Why does a sending host wrap its data in a new header at every layer on the way down? ~~ Bhejne wala host har layer par data ko naye header mein kyun lapetta hai?]]',[
 ['so each layer can carry the information only it needs, trusting the layer below for the rest',1,'Right: this is encapsulation, and it is what lets layers be designed independently.'],
 ['to make the packet larger so it travels slower and more reliably',0,'Size is a side effect, not the goal; the goal is separating concerns.'],
 ['only the link layer adds a header, the others do not',0,'Every layer from application down to link adds its own header.'],
 ['to replace the need for the layer below to do any work at all',0,'Each layer still relies on the one below; encapsulation does not remove that layer\u2019s job.']],
 '[[What does peeling off headers on the receiving side suggest about how they were added? ~~ Lene waale side par headers hataana ye batata hai ki unhe kaise joda gaya tha?]]','[[One at a time, from the bottom layer up; so they must have been added one at a time, top to bottom. ~~ Ek ek karke, sabse neeche wali layer se upar tak; isliye unhe bhi ek ek karke, upar se neeche joda gaya hoga.]]');
group('[[Header fields ~~ Header fields]]');
num('TCP header length from data offset','packet',[[5],[6],[8],[10]],off=>{const a=off*4;return{q:`[[A TCP segment's data offset field reads ${off}. What is the header length, in bytes? ~~ TCP segment ka data offset field ${off} padha jaata hai. Header length bytes mein kya hai?]]`,a,
 w:[[off,'Data offset counts 32-bit words, not bytes: multiply by 4.']],h:'[[Header length = data offset \u00d7 4. ~~ Header length = data offset \u00d7 4.]]',s:`<p>${off} \u00d7 4 = ${a} bytes.</p>`}});
};
