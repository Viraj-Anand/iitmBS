module.exports=({group,num,mcq,multiq,mc})=>{

mc('first','[[In a rule-based expert system, what plays the role of long-term procedural memory in the cognitive-architecture analogy? ~~ Ek rule-based expert system mein, cognitive-architecture analogy mein long-term procedural memory ka role kaun play karta hai?]]',[
 ['[[The rule base (the collection of if-then rules) ~~ Rule base (if-then rules ka collection)]]',1,'[[Right \u2014 the rules are the system\'s stored, learned "how to act" knowledge, just as procedural memory is in a cognitive model. ~~ Sahi \u2014 rules system ka stored, seekha hua "kaise act karna hai" knowledge hain, bilkul jaise procedural memory ek cognitive model mein hoti hai.]]'],
 ['[[Working memory (the current set of known facts) ~~ Working memory (known facts ka current set)]]',0,'[[Working memory corresponds to short-term/working memory, holding the currently active facts, not the stored long-term rules. ~~ Working memory short-term/working memory se correspond karti hai, currently active facts rakhte hue, stored long-term rules nahi.]]'],
 ['[[The conflict set ~~ Conflict set]]',0,'[[The conflict set is just the transient list of currently matching rules in one cycle, not a store of knowledge at all. ~~ Conflict set sirf ek cycle mein currently matching rules ki ek transient list hai, knowledge ka store bilkul nahi.]]']
],
'[[Which part of the system is the knowledge that persists across cycles, and which part is just the currently active facts? ~~ System ka kaunsa hissa cycles ke across persist hone wala knowledge hai, aur kaunsa sirf currently active facts hai?]]',
'[[The rule base holds the system\'s stored knowledge of how to act, mirroring long-term procedural memory, while working memory holds the currently active facts, mirroring short-term memory. ~~ Rule base system ka kaise act karna hai uska stored knowledge rakhta hai, long-term procedural memory ko mirror karte hue, jabki working memory currently active facts rakhti hai, short-term memory ko mirror karte hue.]]');

group('[[Match-resolve-execute ~~ Match-resolve-execute]]');

mcq('What resolve does','mre','[[In the match-resolve-execute cycle, what is the purpose of the Resolve phase? ~~ Match-resolve-execute cycle mein, Resolve phase ka purpose kya hai?]]',[
 ['[[To pick exactly one rule to fire when more than one rule\'s conditions are satisfied ~~ Jab ek se zyada rules ki conditions satisfy hon, exactly ek rule fire karne ke liye choose karna]]',1,'[[Right \u2014 the conflict set from Match can have several candidates; Resolve applies a strategy (priority, recency, etc.) to pick one. ~~ Sahi \u2014 Match se mila conflict set mein kayi candidates ho sakte hain; Resolve ek strategy (priority, recency, etc.) apply karke ek choose karta hai.]]'],
 ['[[To find which rules\' conditions are currently satisfied ~~ Ye dhoondhna ki kaunse rules ki conditions currently satisfy hoti hain]]',0,'[[That is the job of the Match phase, which produces the conflict set that Resolve then narrows down. ~~ Ye Match phase ka kaam hai, jo conflict set produce karta hai jise Resolve phir narrow down karta hai.]]'],
 ['[[To change working memory by asserting or retracting facts ~~ Facts assert ya retract karke working memory badalna]]',0,'[[Changing working memory happens in the Execute phase, after Resolve has already picked which rule to fire. ~~ Working memory badalna Execute phase mein hota hai, Resolve ke pehle se chuke rule ko fire karne ke baad.]]']
],
'[[If Match can return several candidate rules at once, what still needs to happen before any single one actually fires? ~~ Agar Match ek saath kayi candidate rules return kar sakta hai, toh kisi ek ke actually fire hone se pehle kya hona chahiye?]]',
'[[Resolve chooses exactly one rule from the conflict set (using a strategy like priority or recency) so that Execute has a single, well-defined rule to fire each cycle. ~~ Resolve conflict set se exactly ek rule choose karta hai (priority ya recency jaisi strategy use karke) taaki Execute ke paas har cycle fire karne ke liye ek, well-defined rule ho.]]');

group('[[The Rete algorithm ~~ Rete algorithm]]');

multiq('Alpha vs beta nodes','rete','[[Which statements correctly describe Rete\'s alpha and beta nodes? ~~ In mein se kaunse statements Rete ke alpha aur beta nodes ko sahi describe karte hain?]]',[
 ['[[Alpha nodes test a single condition on a single fact ~~ Alpha nodes ek single fact par ek single condition test karte hain]]',1],
 ['[[Beta nodes join partial matches across multiple facts/conditions ~~ Beta nodes kayi facts/conditions ke partial matches ko saath join karte hain]]',1],
 ['[[Partial matches are cached at nodes, so only affected parts are re-evaluated when a fact changes ~~ Partial matches nodes par cache hote hain, isliye fact badalne par sirf affected parts re-evaluate hote hain]]',1],
 ['[[Rete re-checks all rules against all of working memory on every single cycle ~~ Rete har single cycle mein saare rules ko poori working memory ke against dobara check karta hai]]',0]
],
'[[Think about which node type handles a test within one fact versus a test relating two or more facts, and what Rete\'s whole point is about re-checking work. ~~ Socho kaunsa node type ek fact ke andar ka test handle karta hai versus do ya zyada facts ko relate karne wala test, aur Rete ka poora point kaam dobara check karne ke baare mein kya hai.]]',
'[[Alpha nodes test single-fact conditions, beta nodes join matches across facts, and caching partial matches is exactly how Rete avoids re-checking everything from scratch every cycle \u2014 the opposite of the naive, slow approach. ~~ Alpha nodes single-fact conditions test karte hain, beta nodes facts ke across matches join karte hain, aur partial matches cache karna hi hai jisse Rete har cycle sab kuch scratch se dobara check karne se bachta hai \u2014 naive, slow approach ke ulat.]]');

};
