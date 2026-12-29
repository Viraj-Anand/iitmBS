(()=>{let a=80,b=100;const m=say(),n=say();
  const draw=()=>{const c=b-a,p=Math.round(Math.abs(c)/a*1000)/10;
    m.textContent=c===0?L(`No change: it stayed at ${a}.`,`Koi badlaav nahi: ${a} par raha.`):`Sales ${c>0?'rose':'fell'} by ${p} percent, from ${a} to ${b}.`;
    n.textContent=c===0?'':L(`Change ${Math.abs(c)} divided by the old value ${a}.`,`Badlaav ${Math.abs(c)} bhaag purana maan ${a}.`)};
  body('d-change').append(slider('old',20,200,10,a,String,v=>{a=v;draw()}),slider('new',20,200,10,b,String,v=>{b=v;draw()}),m,n);onLang(draw)})();
scene('d-interview',[
['“Why should we hire you?”','“Why should we hire you?”',[['I built a fee tracker used by my college club, so I can handle your reporting task.',1,'Fit with a concrete proof.','Thos saboot ke saath fit.'],['Because I am the best candidate you will ever see.',0,'A boast with no proof.','Bina saboot sheikhi.'],['I really need a job.',0,'It speaks of your need, not your value.','Zaroorat ki baat, qeemat ki nahi.']]],
['“Tell us about a problem in a team.”','“Tell us about a problem in a team.”',[['Two of us disagreed on the design, so I listed both plans with costs, we chose one, and we finished on time.',1,'Situation, action and result.','Situation, action aur result.'],['My teammates were lazy and I did everything.',0,'Blames others.','Doosron par dosh.'],['I have never had any problem.',0,'Sounds unprepared or untrue.','Tayyari ya sachchai par shak.']]],
['“What is your weakness?”','“What is your weakness?”',[['I used to take on too much. Now I list tasks and agree deadlines first.',1,'Honest, with an improvement.','Imaandaar, sudhaar ke saath.'],['I have none.',0,'No one believes this.','Koi nahi maanta.'],['I am always late and I do not care.',0,'Honest but no effort to change.','Badalne ki koshish nahi.']]]]);
sorter('d-gd',[['Good move','Achha kadam'],['Bad move','Bura kadam']],[
['Summarising two views before adding your own','Apna view dene se pehle do views ka saar',0,'It shows listening.','Sunna dikhata hai.'],
['Cutting in while someone is speaking','Kisi ko beech mein kaatna',1,'It breaks the flow.','Flow todta hai.'],
['Inviting a quiet member to speak','Chup sadasya ko bolne bulana',0,'It helps the group.','Group ki madad.'],
['Repeating your point louder each time','Har baar wahi point zor se dohraana',1,'Volume adds no reason.','Zor se kaaran nahi judta.'],
['Bringing the talk back to the topic','Baat ko topic par laana',0,'It keeps the group useful.','Charcha kaam ki rehti hai.']]);
