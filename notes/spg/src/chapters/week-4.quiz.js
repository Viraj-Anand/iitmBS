module.exports=({mc,mcq,multiq,group})=>{

mc('first',
 '[[A teammate has no formal title but keeps the group focused on deadlines and resolves small disagreements before they grow. Is this leadership? ~~ Ek teammate ka koi formal title nahi hai par woh group ko deadlines par focused rakhta hai aur chhote disagreements ko badhne se pehle resolve karta hai. Kya yeh leadership hai?]]',
 [
  ['[[Yes \u2014 leadership is about influence toward a shared goal, not a title ~~ Haan \u2014 leadership ek shared goal ki taraf influence ke baare mein hai, title ke baare mein nahi]]',1,
   '[[Right \u2014 influencing the team toward its goal counts as leadership whether or not a title comes with it. ~~ Sahi \u2014 team ko uske goal ki taraf influence karna leadership hai, chahe title ho ya na ho.]]'],
  ['[[No \u2014 without a formal title, this is just being a helpful teammate ~~ Nahi \u2014 bina formal title ke, yeh sirf ek helpful teammate hona hai]]',0,
   '[[A title isn\'t what defines leadership here \u2014 the actual influence on the team\'s focus and outcomes is. ~~ Yahan title leadership define nahi karta \u2014 team ke focus aur outcomes par actual influence karta hai.]]'],
  ['[[Only if the manager later promotes them to team lead ~~ Sirf tab jab manager unhe baad mein team lead promote kare]]',0,
   '[[Leadership doesn\'t require a later promotion to count \u2014 the influence was already happening. ~~ Leadership ko baad mein promotion ki zaroorat nahi \u2014 influence pehle se ho raha tha.]]']
 ],
 '[[Focus on what the person is actually doing for the team\'s goal, not their job title. ~~ Focus karo person actually team ke goal ke liye kya kar raha hai, uska job title nahi.]]',
 '[[Leadership is the ability to influence people toward a shared goal \u2014 it can exist with or without a formal title. ~~ Leadership logon ko shared goal ki taraf influence karne ki ability hai \u2014 yeh formal title ke saath ya bina ho sakti hai.]]');

group('[[Leading yourself and others ~~ Khud aur doosron ko lead karna]]');

mcq('Self-leadership before others','self',
 '[[A new team lead is consistently late to their own meetings and misses their own deadlines, but expects the team to be punctual. What\'s the issue? ~~ Ek naya team lead apni hi meetings mein consistently late hai aur apni deadlines miss karta hai, par team se punctual hone ki expect karta hai. Issue kya hai?]]',
 [
  ['[[They haven\'t established self-leadership (Level 1) before trying to direct others ~~ Unhone doosron ko direct karne se pehle self-leadership (Level 1) establish nahi ki]]',1,
   '[[Right \u2014 managing your own discipline comes before earning the trust to lead others; this leader is skipping that step. ~~ Sahi \u2014 doosron ko lead karne ka trust kamaane se pehle apni discipline manage karna aata hai; yeh leader woh step skip kar raha hai.]]'],
  ['[[The team is simply not following instructions ~~ Team simply instructions follow nahi kar rahi]]',0,
   '[[The problem described is the leader\'s own behaviour, not the team\'s. ~~ Jo problem describe hui hai woh leader ka apna behaviour hai, team ka nahi.]]'],
  ['[[The team needs clearer written instructions ~~ Team ko clearer written instructions chahiye]]',0,
   '[[Clarity of instructions isn\'t the issue here \u2014 the leader\'s own discipline and consistency is. ~~ Yahan instructions ki clarity issue nahi hai \u2014 leader ki apni discipline aur consistency issue hai.]]']
 ],
 '[[Think about what has to come before someone can credibly direct others. ~~ Socho kisi ko doosron ko credibly direct karne se pehle kya aana chahiye.]]',
 '[[Level 1, leading yourself \u2014 managing your own discipline and accountability \u2014 has to come before you can credibly lead others. ~~ Level 1, khud ko lead karna \u2014 apni discipline aur accountability manage karna \u2014 doosron ko credibly lead karne se pehle aana chahiye.]]');

mcq('Micromanaging effect','others',
 '[[A manager insists on approving every small decision their team makes, even routine ones. Over six months, what\'s the likely effect on the team? ~~ Ek manager team ke har chhote decision ko khud approve karne pe insist karta hai, routine wale bhi. 6 mahine mein, team par likely effect kya hoga?]]',
 [
  ['[[The team doesn\'t develop the judgment to act without the manager (Level 3 fails) ~~ Team manager ke bina act karne ki judgment develop nahi karti (Level 3 fail)]]',1,
   '[[Right \u2014 Level 3 (leading others to lead themselves) means giving ownership and autonomy, which micromanaging prevents. ~~ Sahi \u2014 Level 3 (doosron ko lead karna taaki wo khud ko lead karein) matlab ownership-autonomy dena, jo micromanaging rokta hai.]]'],
  ['[[The team becomes faster at making decisions on their own ~~ Team apne decisions lene mein faster ho jaati hai]]',0,
   '[[The opposite tends to happen \u2014 constant approval-seeking slows the team and stunts their independent judgment. ~~ Iska ulta hota hai \u2014 constant approval-seeking team ko slow karta hai.]]'],
  ['[[Nothing changes, since approving decisions has no effect on team growth ~~ Kuch nahi badalta, kyunki decisions approve karne ka team growth par koi effect nahi hai]]',0,
   '[[Constant approval-seeking does have a real effect \u2014 it stops the team from developing independent judgment over time. ~~ Constant approval-seeking ka real effect hota hai \u2014 yeh team ko independent judgment develop karne se rokta hai.]]']
 ],
 '[[Think about what happens to a team\'s judgment when every decision routes back to one person. ~~ Socho team ki judgment ka kya hota hai jab har decision ek hi person ke paas wapas jaata hai.]]',
 '[[Leading others to lead themselves means giving ownership and autonomy \u2014 a leader who decides everything leaves the team unable to act independently. ~~ Doosron ko lead karna taaki wo khud ko lead karein matlab ownership-autonomy dena \u2014 ek leader jo sab kuch decide karta hai, team ko independently act karne ke layak nahi chhodta.]]');

group('[[Leadership styles ~~ Leadership styles]]');

mcq('Task vs people oriented','styles',
 '[[A team lead opens every stand-up by personally checking in on how each teammate is doing before discussing tasks. Which leadership style is this? ~~ Ek team lead har stand-up tasks discuss karne se pehle har teammate se personally check-in karta hai. Yeh konsi leadership style hai?]]',
 [
  ['[[People-oriented \u2014 focuses on relationships and psychological safety ~~ People-oriented \u2014 relationships aur psychological safety par focus]]',1,
   '[[Right \u2014 this is the textbook example of a people-oriented leader, who measures success through psychological safety. ~~ Sahi \u2014 yeh people-oriented leader ka textbook example hai, jo success ko psychological safety se measure karta hai.]]'],
  ['[[Task-oriented \u2014 focuses on deadlines and benchmarks ~~ Task-oriented \u2014 deadlines aur benchmarks par focus]]',0,
   '[[A personal check-in before tasks is about relationships and well-being, not deadlines or performance benchmarks. ~~ Tasks se pehle personal check-in relationships-well-being ke baare mein hai, deadlines ya benchmarks ke baare mein nahi.]]'],
  ['[[Neither \u2014 this is just normal meeting etiquette ~~ Dono nahi \u2014 yeh sirf normal meeting etiquette hai]]',0,
   '[[This specific, repeated behaviour is exactly how the course defines the people-oriented style, not generic etiquette. ~~ Yeh specific, repeated behaviour exactly wahi hai jisse course people-oriented style define karta hai, generic etiquette nahi.]]']
 ],
 '[[Match the described behaviour to its keyword: relationships/well-being, or results/deadlines? ~~ Described behaviour ko uske keyword se match karo: relationships/well-being, ya results/deadlines?]]',
 '[[People-oriented leaders measure success through psychological safety and are strong on motivation, loyalty and trust \u2014 personal check-ins are the classic example. ~~ People-oriented leaders success ko psychological safety se measure karte hain aur motivation-loyalty-trust mein strong hote hain \u2014 personal check-ins classic example hai.]]');

mcq('Strict protocol example','styles',
 '[[A lead enforces exact data-cleaning protocols and strict deadlines on every project, regardless of how the team feels about it. Which style is this? ~~ Ek lead har project par exact data-cleaning protocols aur strict deadlines enforce karta hai, team ko kaisa laga uski parwaah kiye bina. Yeh konsi style hai?]]',
 [
  ['[[Task-oriented \u2014 focuses on results, deadlines and processes ~~ Task-oriented \u2014 results, deadlines aur processes par focus]]',1,
   '[[Right \u2014 strict protocol and deadline enforcement is the textbook task-oriented example. ~~ Sahi \u2014 strict protocol aur deadline enforcement task-oriented ka textbook example hai.]]'],
  ['[[People-oriented \u2014 focuses on relationships and growth ~~ People-oriented \u2014 relationships aur growth par focus]]',0,
   '[[There\'s no mention of relationships or well-being here \u2014 only protocols and deadlines, which is task-oriented. ~~ Yahan relationships ya well-being ka mention nahi hai \u2014 sirf protocols aur deadlines, jo task-oriented hai.]]'],
  ['[[Both equally, since every leader uses both styles the same amount ~~ Dono equally, kyunki har leader dono styles equally use karta hai]]',0,
   '[[This specific scenario describes only process- and deadline-driven behaviour, which is clearly task-oriented. ~~ Yeh specific scenario sirf process aur deadline-driven behaviour describe karta hai, jo clearly task-oriented hai.]]']
 ],
 '[[Think about whether the described behaviour measures performance benchmarks or psychological safety. ~~ Socho described behaviour performance benchmarks measure karta hai ya psychological safety.]]',
 '[[Task-oriented leaders focus on results, deadlines and processes, measured through performance benchmarks \u2014 exactly what strict protocol enforcement shows. ~~ Task-oriented leaders results, deadlines aur processes par focus karte hain, performance benchmarks se measure \u2014 exactly jo strict protocol enforcement dikhata hai.]]');

};
