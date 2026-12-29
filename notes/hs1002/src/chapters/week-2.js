sorter('d-adverb',[['Manner','Manner'],['Time / frequency','Time / frequency'],['Degree','Degree'],['Comment','Comment'],['Focus','Focus']],[
['“She sang SOFTLY.”','“She sang SOFTLY.”',0,'It tells how she sang.','Kaise gaaya, batata hai.'],
['“We meet TWICE a week.”','“We meet TWICE a week.”',1,'How often.','Kitni baar.'],
['“The tea is RATHER sweet.”','“The tea is RATHER sweet.”',2,'It measures how sweet.','Kitni meethi, naapta hai.'],
['“SADLY, the match was cancelled.”','“SADLY, the match was cancelled.”',3,'The speaker’s feeling about the whole fact.','Poori baat par bolne wale ka ehsaas.'],
['“ONLY Meera knew the answer.”','“ONLY Meera knew the answer.”',4,'It picks out Meera.','Meera par dhyan.'],
['“He left EARLY.”','“He left EARLY.”',1,'When he left.','Kab gaya.']]);
(()=>{let t='Present',a='simple';const F={Past:{simple:'wrote',continuous:'was writing',perfect:'had written','perfect continuous':'had been writing'},Present:{simple:'writes',continuous:'is writing',perfect:'has written','perfect continuous':'has been writing'},Future:{simple:'will write',continuous:'will be writing',perfect:'will have written','perfect continuous':'will have been writing'}},
  N={simple:['The action seen as a whole.','Kaam poora ek saath dekha.'],continuous:['Still in progress.','Abhi chal raha hai.'],perfect:['Done before a point in time.','Kisi samay se pehle khatam.'],'perfect continuous':['Going on for a while up to a point.','Kisi point tak kuch der se chalta.']};
  const pic=el('p',{style:'font-size:1.4rem;text-align:center'}),m=say();
  const draw=()=>{pic.textContent=`Ravi ${F[t][a]} a report.`;m.textContent=t+' '+a+'. '+L(N[a][0],N[a][1])};
  body('d-tense').append(pic,el('div',{class:'dctl'},choice('time',[['Past','Past'],['Present','Present'],['Future','Future']],t,v=>{t=v;draw()}),choice('aspect',[['simple','simple'],['continuous','continuous'],['perfect','perfect'],['perfect continuous','perfect continuous']],a,v=>{a=v;draw()})),m);onLang(draw)})();
order('d-passive',[['Find the object: the meal.','Object dhoondho: the meal.'],['Move it to the front as the subject.','Use aage subject banao.'],['Add be in the same tense: is.','Usi tense ka be lagao: is.'],['Add the past participle: cooked.','Past participle lagao: cooked.'],['Optionally add by the chef.','Chaaho to by the chef jodo.']]);
scene('d-degree',[
['Two brothers: “Arun is ___ than Vivek.”','Do bhai: “Arun is ___ than Vivek.”',[['taller',1,'Two things need the comparative.','Do cheezon mein comparative.'],['tallest',0,'Superlative needs three or more.','Superlative teen ya zyada mein.'],['more taller',0,'Double comparison.','Do baar tulna.']]],
['A whole class: “She is the ___ student.”','Poori class: “She is the ___ student.”',[['most careful',1,'Superlative for a long adjective.','Lambe adjective ka superlative.'],['more careful',0,'That compares only two.','Ye sirf do ke liye.'],['carefullest',0,'Not a standard form.','Standard roop nahi.']]],
['Soup that would burn your mouth: “It is ___ hot to drink.”','Mooh jalane wala soup: “It is ___ hot to drink.”',[['too',1,'Too means beyond the limit.','Too matlab hadd se aage.'],['very',0,'Very does not say it cannot be drunk.','Very se “pee nahi sakte” nahi banta.'],['enough',0,'Enough follows the adjective.','Enough adjective ke baad aata hai.']]]]);
