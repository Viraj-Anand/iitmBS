(()=>{
  sorter('d-level',[['Morphology'],['Syntax'],['Semantics'],['Discourse'],['Pragmatics']],[
    ['Splitting "unhelpful" into un, help, ful','"unhelpful" ko un, help, ful mein todna',0,'Parts of a word.','Shabd ke hisse.'],
    ['Deciding which noun an adjective modifies','Adjective kis noun ko batata hai',1,'Structure of the sentence.','Vaakya ki banawat.'],
    ['Deciding whether "bank" means money or river','"bank" paisa ya nadi kinara',2,'Meaning of a word.','Shabd ka matlab.'],
    ['Finding who "he" is from an earlier sentence','Pichhle vaakya se "he" kaun',3,'Links across sentences.','Vaakyon ke beech rishta.'],
    ['Reading "Can you pass the salt?" as a request','"Can you pass the salt?" ko guzaarish samajhna',4,'Intention in context.','Context mein iraada.']]);
  pickshow('d-amb',[['I saw her duck',['her pet bird','her lowering her head']],['Visiting relatives can be boring',['going to visit them','relatives who visit']],['I saw the man with a telescope',['I used the telescope','the man had it']]],r=>({pre:r.map((x,i)=>(i+1)+'. '+x).join('\n'),note:L('One string of words, two meanings.','Ek hi shabd, do matlab.')}));
})();
