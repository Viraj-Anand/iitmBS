sorter('d-figure',[['Simile','Simile'],['Metaphor','Metaphor'],['Personification','Personification'],['Hyperbole','Hyperbole']],[
['“The exam hall was as quiet as a library.”','“The exam hall was as quiet as a library.”',0,'It compares with as.','as se tulna.'],
['“My brother is a walking encyclopedia.”','“My brother is a walking encyclopedia.”',1,'It calls him the thing itself.','Use wahi cheez keh diya.'],
['“The kettle shouted for attention.”','“The kettle shouted for attention.”',2,'A kettle does a human act.','Kettle insaani kaam karti hai.'],
['“I have told you a million times.”','“I have told you a million times.”',3,'Plain exaggeration.','Saaf badhaa chadhaa.'],
['“The news hit him like a brick.”','“The news hit him like a brick.”',0,'It uses like.','like aaya hai.'],
['“The classroom was a zoo after lunch.”','“The classroom was a zoo after lunch.”',1,'No like or as.','like ya as nahi.'],
['“The morning sun smiled on the fields.”','“The morning sun smiled on the fields.”',2,'The sun smiles.','Sooraj muskuraata hai.']]);
scene('d-marker',[
['You are giving a second reason: “The hotel is far. ___, it is costly.”','Aap doosra kaaran de rahe ho: “The hotel is far. ___, it is costly.”',[['Besides',1,'It adds one more point against.','Ek aur baat jodta hai.'],['Therefore',0,'Cost is not a result of distance here.','Daam doori ka nateeja nahi.'],['By the way',0,'That changes the topic.','Ye vishay badalta hai.']]],
['You correct yourself: “He is rude. ___, he is very blunt.”','Aap apni baat sudhaarte ho: “He is rude. ___, he is very blunt.”',[['I mean',1,'It restates more exactly.','Baat ko sahi shabdon mein kehta hai.'],['Moreover',0,'That adds, it does not correct.','Ye jodta hai, sudhaarta nahi.'],['So',0,'No result is being drawn.','Koi nateeja nahi nikal raha.']]],
['A friend asks if you liked the film and you agree fully: “___!”','Dost puchta hai film achhi lagi, aap poori tarah sahmat: “___!”',[['Absolutely',1,'Strong agreement.','Poori sahmati.'],['However',0,'That signals disagreement.','Ye asahmati dikhata hai.'],['That is',0,'It introduces an explanation.','Ye samjhaane ke liye hai.']]]]);
(()=>{const words=['I','did','not','take','the','pen'],hint=[['Someone else took it.','Kisi aur ne liya.'],['A firm denial: really, I did not.','Pakka inkaar: sach mein nahi.'],['Denies flatly.','Seedha inkaar.'],['I did something else with it, perhaps borrowed or moved it.','Shayad udhaar liya ya khiskaya, liya nahi.'],['Not that particular pen, maybe some pen.','Wo khaas pen nahi, koi aur.'],['I took something else.','Maine kuch aur liya.']];
  const box=body('d-stress');let k=0;const out=say();
  const draw=()=>{const r=row(...words.map((w,i)=>btn(i===k?w.toUpperCase():w,()=>{k=i;draw()},i===k?'btn':'btn quiet')));out.textContent=L(hint[k][0],hint[k][1]);box.replaceChildren(r,out)};onLang(draw)})();
