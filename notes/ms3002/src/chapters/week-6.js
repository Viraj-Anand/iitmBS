sorter('d-metric',[['Cut through'],['Comprehension'],['Likeability'],['Persuasion']],[
 ['Will anyone notice it between six other ads?','Chhe doosre ads ke beech koi dekhega?',0,'Noticing is cut through.','Nazar aana cut through hai.'],
 ['Do viewers understand that the phone has a two day battery?','Kya darshak samajhte hain ki phone ki battery do din chalti hai?',1,'This is about the message.','Ye sandesh ke baare mein hai.'],
 ['Will they now think of buying our brand?','Kya ab wo humara brand khareedne ka sochenge?',3,'A change towards buying is persuasion.','Khareedne ki taraf badlaav persuasion hai.'],
 ['Did they smile and want to see it again?','Kya wo muskuraye aur dobara dekhna chaha?',2,'Enjoyment is likeability.','Mazaa likeability hai.']]);
calc('d-ad',[['r','Unaided ad recall %','Unaided ad recall %',0,100,5,20],['m','Understood the message %','Sandesh samjha %',0,100,5,70],['p','Rise in favourable disposition (points)','Favourable disposition mein badhat (points)',-10,30,1,3]],v=>{
  const bad=[];if(v.r<30)bad.push(['cut through','cut through']);if(v.m<60)bad.push(['message','message']);if(v.p<5)bad.push(['persuasion','persuasion']);
  return{say:bad.length?[`Rework. Weak on: ${bad.map(b=>b[0]).join(', ')}.`,`Dobara banao. Kamzor: ${bad.map(b=>b[1]).join(', ')}.`]:['All three clear the practice cut offs. Launch.','Teeno practice cut off paar. Launch karo.']}});
