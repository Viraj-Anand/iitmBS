module.exports=({mc,mcq,multiq,group})=>{

mc('first',
 '[[What does an "outline" refer to, in the context of preparing a presentation? ~~ Presentation prepare karne ke context mein "outline" ka matlab kya hai?]]',
 [
  ['[[A structured list of the main topics or key points to be covered ~~ Ek structured list jo main topics ya key points cover karti hai jo cover karne hain]]',1,
   '[[Right — this is the exact, exam-tested definition of an outline. ~~ Sahi — yeh outline ki exact, exam-tested definition hai.]]'],
  ['[[A checklist of everything the audience might need ~~ Ek checklist jo audience ko jo bhi chahiye ho sab cover kare]]',0,
   '[[This is a common distractor — an outline is about the content\'s structure, not audience needs. ~~ Yeh ek common distractor hai — outline content ke structure ke baare mein hai, audience needs ke baare mein nahi.]]'],
  ['[[A compilation of every reference or tool used ~~ Har reference ya tool ki compilation jo use hui]]',0,
   '[[This is also a distractor — an outline is not a list of tools or sources. ~~ Yeh bhi ek distractor hai — outline tools ya sources ki list nahi hai.]]']
 ],
 '[[Think about what structures the content of a talk, not what supports it. ~~ Socho talk ke content ko kya structure karta hai, usse kya support karta hai nahi.]]',
 '[[An outline is specifically a structured list of main topics or key points \u2014 not a tools list, not an audience checklist, not a reference compilation. ~~ Outline specifically main topics ya key points ki structured list hai \u2014 tools list nahi, audience checklist nahi, reference compilation nahi.]]');

group('[[Presentations and data visualization ~~ Presentations aur data visualization]]');

mcq('What prevents misleading graphs','present',
 '[[Which practice most directly helps prevent a graph from being misleading? ~~ Konsi practice sabse directly ek graph ko misleading hone se rokti hai?]]',
 [
  ['[[Using complete and consistent scales for the graph axes ~~ Graph axes ke liye complete aur consistent scales use karna]]',1,
   '[[Right — a truncated or inconsistent axis is the classic way a graph misleads a reader. ~~ Sahi — ek truncated ya inconsistent axis hi classic tarika hai jisse graph reader ko mislead karta hai.]]'],
  ['[[Adding a 3D effect to make the chart look more engaging ~~ Chart ko zyada engaging dikhane ke liye 3D effect add karna]]',0,
   '[[3D effects distort how big a slice or bar actually looks \u2014 they cause misleading graphs, they don\'t prevent them. ~~ 3D effects slice ya bar ka actual size distort karte hain \u2014 ye misleading graphs cause karte hain, roktay nahi.]]'],
  ['[[Stacking several series into one bar without labelling each segment ~~ Kai series ko ek bar mein stack karna bina har segment label kiye]]',0,
   '[[An unlabelled stacked graph hides what each segment represents, which misleads rather than clarifies. ~~ Ek unlabelled stacked graph chhupaata hai ki har segment kya represent karta hai, jo clarify karne ke bajaye mislead karta hai.]]']
 ],
 '[[Think about what makes an axis trustworthy at first glance. ~~ Socho ek axis first glance mein trustworthy kya banata hai.]]',
 '[[Complete, consistent axis scales are the direct fix; 3D effects and unlabelled stacking are themselves causes of misleading graphs. ~~ Complete, consistent axis scales hi direct fix hain; 3D effects aur unlabelled stacking khud misleading graphs ke causes hain.]]');

mcq('Slide duplicating speech','present',
 '[[A speaker\'s slide has every sentence they plan to say, word for word. What\'s the likely effect? ~~ Ek speaker ki slide mein woh har sentence hai jo woh bolne wala hai, word for word. Likely effect kya hoga?]]',
 [
  ['[[The audience reads the slide instead of listening to the speaker ~~ Audience speaker ko sunne ke bajaye slide padhti hai]]',1,
   '[[Right — a slide that repeats the speech word for word competes with the speaker instead of supporting them. ~~ Sahi — ek slide jo speech ko word-for-word repeat karti hai, speaker ko support karne ke bajaye compete karti hai.]]'],
  ['[[The presentation becomes clearer because everything is written down ~~ Presentation clear ho jaati hai kyunki sab kuch likha hai]]',0,
   '[[Writing everything down doesn\'t add clarity \u2014 it pulls focus away from the speaker, who should add value beyond the text. ~~ Sab kuch likhna clarity nahi badhaata \u2014 yeh focus speaker se hata deta hai.]]'],
  ['[[The audience remembers the talk better because of the repetition ~~ Audience talk ko better yaad rakhti hai repetition ki wajah se]]',0,
   '[[Reading the same words off a slide while they\'re spoken usually causes people to tune out one channel, not remember more. ~~ Jo bola ja raha hai wahi slide pe padhna usually ek channel tune out karwaata hai, zyada yaad nahi rakhwaata.]]']
 ],
 '[[Think about what competes for the audience\'s attention. ~~ Socho audience ka attention kiske saath compete karta hai.]]',
 '[[Slides should support the spoken point, not duplicate it \u2014 duplication splits attention between reading and listening. ~~ Slides ko spoken point support karna chahiye, usse duplicate nahi karna chahiye.]]');

group('[[Reports and email ~~ Reports aur email]]');

mcq('Report order','report',
 '[[A junior engineer writes a bug report in the exact order they debugged it \u2014 five paragraphs of attempts before finally stating the root cause in the last line. What\'s the issue? ~~ Ek junior engineer bug report usi order mein likhta hai jis order mein debug kiya \u2014 5 paragraphs attempts ke, last line mein root cause batata hai. Issue kya hai?]]',
 [
  ['[[The report is organized chronologically, not by what the reader needs first ~~ Report chronologically organize hai, reader ko pehle kya chahiye uske hisaab se nahi]]',1,
   '[[Right — a reader skimming the report would miss the root cause entirely since it\'s buried at the end. ~~ Sahi — report skim karne wala reader root cause bilkul miss kar dega kyunki woh end mein dafan hai.]]'],
  ['[[The report is too short to be useful ~~ Report zyada chhota hai useful hone ke liye]]',0,
   '[[Length isn\'t the problem described here \u2014 the order of information is. ~~ Yahan length problem nahi hai \u2014 information ka order problem hai.]]'],
  ['[[The report uses too much technical jargon ~~ Report mein zyada technical jargon use hua hai]]',0,
   '[[Jargon isn\'t mentioned as an issue here \u2014 the structural order of the report is. ~~ Jargon yahan issue nahi hai \u2014 report ka structural order issue hai.]]']
 ],
 '[[A good report leads with what the reader needs most, not with how the writer got there. ~~ Ek achhi report reader ko sabse zyada kya chahiye usse lead karti hai, writer wahan kaise pahuncha usse nahi.]]',
 '[[Reports should be organized by reader priority (most important first), not the chronological order of discovery. ~~ Reports reader priority ke hisaab se organize honi chahiye, discovery ke chronological order ke hisaab se nahi.]]');

mcq('CC vs BCC','report',
 '[[You need to send a sensitive announcement to 200 people who should not see each other\'s addresses. What should you use? ~~ Aapko ek sensitive announcement 200 logon ko bhejni hai jinhe ek-doosre ke addresses nahi dikhne chahiye. Kya use karna chahiye?]]',
 [
  ['[[BCC, so the recipient list stays hidden from everyone ~~ BCC, taaki recipient list sabse hidden rahe]]',1,
   '[[Right — BCC hides the recipient list, which is exactly what a large or sensitive distribution list needs. ~~ Sahi — BCC recipient list hide karta hai, jo ek large ya sensitive distribution list ke liye exactly chahiye.]]'],
  ['[[CC, so everyone can see who else received it ~~ CC, taaki sab dekh sakein kisko aur mila]]',0,
   '[[CC keeps the recipient list visible to everyone \u2014 the opposite of what\'s needed here. ~~ CC recipient list sabko visible rakhta hai \u2014 yahan jo chahiye uska opposite.]]'],
  ['[[Reply All, so everyone stays in the loop ~~ Reply All, taaki sab loop mein rahein]]',0,
   '[[Reply All is for responding within an existing thread, not for the choice between CC and BCC on a new send. ~~ Reply All ek existing thread mein respond karne ke liye hai, naye send par CC-BCC ki choice ke liye nahi.]]']
 ],
 '[[Think about which option hides the recipient list from the recipients themselves. ~~ Socho konsa option recipients se unki list hide karta hai.]]',
 '[[BCC is for exactly this case \u2014 a large or sensitive list where recipients should not see each other. ~~ BCC exactly isi case ke liye hai \u2014 ek large ya sensitive list jahan recipients ek-doosre ko nahi dikhne chahiye.]]');

}
