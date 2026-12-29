module.exports=({group,num,mc})=>{
mc('tokens','[[Maximal munch means the scanner... ~~ Maximal munch ka matlab hai scanner...]]',[
 ['always extends the current token as long as some valid continuation exists',1,'Right: it keeps matching the longest possible token before starting a new one.'],
 ['always picks the shortest possible token',0,'That is the opposite of maximal munch.'],
 ['ignores whitespace entirely, never using it to end a token',0,'Whitespace does end a token, even though it is then discarded.'],
 ['restarts from the beginning of the input on every token',0,'Scanning moves forward through the input, not back to the start.']],
 '[[Why "longest" and not "shortest"? ~~ "Sabse lamba" kyun, "sabse chhota" nahi?]]','[[Because a shorter match could split a word like "count" into many meaningless pieces. ~~ Kyunki chhota match "count" jaise shabd ko kayi bemani tukdon mein tod sakta hai.]]');
group('[[Tracing the DFA ~~ DFA trace karna]]');
num('DFA accept or reject','dfa',[['ab12',1],['12ab',0],['a',1],['1',0]],(str,acc)=>{
  const states={q0:{a:'q1',b:'q1'},q1:{a:'q1',b:'q1',1:'q1',2:'q1'}};
  let cur='q0',ok=true;
  for(const c of str){const nx=(states[cur]||{})[c];if(nx===undefined){ok=false;break;}cur=nx;}
  const accepted=ok&&cur==='q1'?1:0;
  return{q:`[[Using the identifier DFA from the demo above (start q0, letters go to q1, q1 accepts letters and digits), does it ACCEPT the string "${str}"? Answer 1 for yes, 0 for no. ~~ Upar wale demo ke identifier DFA se (start q0, letters se q1, q1 letters aur digits dono accept karta hai), kya ye string "${str}" ko ACCEPT karta hai? Haan ke liye 1, nahi ke liye 0.]]`,a:accepted,
  w:[],h:'[[A digit cannot be the very first character - there is no transition for it from q0. ~~ Digit sabse pehla character nahi ho sakta - q0 se iske liye koi transition nahi hai.]]',s:`<p>${accepted?'Accepted - starts with a letter, rest are letters/digits.':'Rejected - stuck with no valid transition, or never reaches q1 as the first move.'}</p>`};
});
};
