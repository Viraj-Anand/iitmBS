module.exports=({mc,mcq,multiq,group})=>{

mc('first',
 '[[A manager texts a teammate "lunch at 1?" over chat. Which pair of types does this best fit? ~~ Ek manager teammate ko chat par "lunch at 1?" text karta hai. Ye kaunse pair mein sabse achha fit hota hai?]]',
 [
  ['[[Written, Internal, Informal ~~ Written, Internal, Informal]]',1,
   '[[Right — it is typed (written), stays inside the team (internal), and is a casual ad hoc message (informal). ~~ Sahi — yeh type hua hai (written), team ke andar hai (internal), aur casual ad hoc message hai (informal).]]'],
  ['[[Oral, External, Formal ~~ Oral, External, Formal]]',0,
   '[[It is typed, not spoken (so not oral), stays within the team (not external), and is casual (not formal). ~~ Yeh type hua hai, bola nahi gaya (isliye oral nahi), team ke andar hai (external nahi), aur casual hai (formal nahi).]]'],
  ['[[Non-verbal, Vertical, Formal ~~ Non-verbal, Vertical, Formal]]',0,
   '[[A text message is written, not non-verbal, and it is between peers, not up/down a hierarchy. ~~ Ek text message written hota hai, non-verbal nahi, aur ye peers ke beech hai, hierarchy mein upar-neeche nahi.]]']
 ],
 '[[Check each pair: is it typed or spoken, inside the team or outside it, casual or official? ~~ Har pair check karo: typed ya spoken, team ke andar ya bahar, casual ya official?]]',
 '[[A typed, casual message that stays within the team is Written, Internal and Informal. ~~ Ek typed, casual message jo team ke andar rehta hai woh Written, Internal aur Informal hai.]]');

group('[[Barriers ~~ Barriers]]');

mcq('Identify the barrier type','barriers',
 '[[Vikas found it difficult to communicate with his remote, international teammate because emails and chats lacked body language cues. What type of barrier is this? ~~ Vikas apne remote, international teammate se communicate karne mein difficulty feel karta hai kyunki emails-chats mein body language cues nahi the. Ye kaunsa barrier hai?]]',
 [
  ['[[Physical barrier \u2014 the digital medium itself removes non-verbal cues ~~ Physical barrier \u2014 digital medium khud non-verbal cues hata deta hai]]',1,
   '[[Right — the medium lacking non-verbal cues in digital communication is classified as a Physical barrier. ~~ Sahi — digital communication mein non-verbal cues ki kami Physical barrier mein aati hai.]]'],
  ['[[Cultural barrier \u2014 the teammate is from another country ~~ Cultural barrier \u2014 teammate doosre desh se hai]]',0,
   '[[The teammate\'s nationality is a distractor here; the actual cause named is the medium lacking cues, which is physical. ~~ Teammate ki nationality yahan ek distractor hai; asli cause medium mein cues ki kami hai, jo physical hai.]]'],
  ['[[Organizational barrier \u2014 too many layers of approval ~~ Organizational barrier \u2014 approval ke bahut layers]]',0,
   '[[No hierarchy or approval chain is mentioned in this scenario at all. ~~ Is scenario mein koi hierarchy ya approval chain mention hi nahi hui.]]']
 ],
 '[[Ask: is the stated cause about the communication medium itself, or about culture, or about structure? ~~ Poocho: stated cause communication medium ke baare mein hai, ya culture ke baare mein, ya structure ke baare mein?]]',
 '[[When the medium (digital chat/email) itself removes non-verbal cues, that is a Physical barrier, whatever the teammate\'s background. ~~ Jab medium (digital chat/email) khud non-verbal cues hata deta hai, woh Physical barrier hai, teammate ka background chahe kuch bhi ho.]]');

multiq('Barrier matching','barriers',
 '[[Which of these are examples of a Psychological barrier to communication? ~~ In mein se kaunse Psychological barrier ke example hain?]]',
 [
  ['[[Assuming the listener already agrees, without checking ~~ Bina check kiye assume karna ki listener pehle se agree karta hai]]',1],
  ['[[A message loses detail passing through four layers of managers ~~ Ek message detail kho deta hai 4 managers ke through pass hote hue]]',0],
  ['[[Being too anxious or fearful to speak up in a meeting ~~ Meeting mein bolne se zyada anxious ya fearful hona]]',1],
  ['[[A video call freezing for ten seconds during a key point ~~ Ek video call 10 second ke liye freeze hona important point ke time]]',0]
 ],
 '[[Psychological barriers come from inside a person\'s own mind \u2014 bias, fear, assumptions \u2014 not from structure or connectivity. ~~ Psychological barriers insaan ke apne mind se aate hain \u2014 bias, fear, assumptions \u2014 structure ya connectivity se nahi.]]',
 '[[Assumptions and anxiety are psychological; the management-layer problem is organizational and the frozen call is physical. ~~ Assumptions aur anxiety psychological hain; management-layer problem organizational hai aur freeze hua call physical hai.]]');

group('[[10 Cs and active listening ~~ 10 Cs aur active listening]]');

mcq('Which C is missing','tenc',
 '[[A manager sends a one-line email: "Fix this." Which of the 10 Cs is most clearly missing? ~~ Ek manager ek line ka email bhejta hai: "Fix this." 10 Cs mein se kaunsa sabse zyada miss hai?]]',
 [
  ['[[Complete \u2014 it doesn\'t say what to fix, by when, or why ~~ Complete \u2014 yeh nahi batata kya fix karna hai, kab tak, ya kyun]]',1,
   '[[Right — the message is short but leaves out the information the receiver actually needs to act. ~~ Sahi — message chhota hai par receiver ko act karne ke liye jo information chahiye woh miss hai.]]'],
  ['[[Correct \u2014 the grammar and spelling are wrong ~~ Correct \u2014 grammar aur spelling galat hai]]',0,
   '[[The grammar is fine; the problem is missing information, not accuracy. ~~ Grammar theek hai; problem missing information hai, accuracy nahi.]]'],
  ['[[Confident \u2014 the sender sounds unsure ~~ Confident \u2014 sender unsure lag raha hai]]',0,
   '[[The sender sounds direct, even blunt \u2014 confidence isn\'t the gap here. ~~ Sender direct lag raha hai, blunt bhi \u2014 confidence yahan gap nahi hai.]]']
 ],
 '[[Ask what the receiver would need to actually act correctly. ~~ Socho receiver ko sahi se act karne ke liye kya chahiye hoga.]]',
 '[[A complete message says what, why and by when \u2014 a bare instruction leaves the receiver guessing. ~~ Ek complete message batata hai kya, kyun aur kab tak \u2014 ek bare instruction receiver ko guess karne chhod deta hai.]]');

mcq('Active listening response','types',
 '[[In a standup, a colleague says "I\'m blocked." The most active-listening response is: ~~ Standup mein ek colleague kehta hai "I\'m blocked." Sabse active-listening wala response kya hai?]]',
 [
  ['[[\u201cSo you\u2019re blocked on the API key \u2014 what have you tried so far?\u201d ~~ \u201cToh aap API key par blocked ho \u2014 ab tak kya try kiya hai?\u201d]]',1,
   '[[Right — reflecting back what you heard, then asking before jumping to a fix, is active listening. ~~ Sahi — jo suna woh reflect karna, phir fix se pehle poochna, yahi active listening hai.]]'],
  ['[[\u201cJust restart your laptop, that usually fixes it.\u201d ~~ \u201cBas laptop restart karo, usually fix ho jata hai.\u201d]]',0,
   '[[This jumps straight to a fix without first understanding the actual block \u2014 that\'s replying, not listening. ~~ Yeh seedha fix pe jaata hai bina asli block samjhe \u2014 yeh reply hai, listening nahi.]]'],
  ['[[Staying silent and moving to the next person\'s update ~~ Chup rehna aur next person ke update par move karna]]',0,
   '[[Silence without any acknowledgement isn\'t active listening either \u2014 the person gets no signal they were heard. ~~ Bina kisi acknowledgement ke chup rehna bhi active listening nahi hai \u2014 person ko signal nahi milta ki suna gaya.]]']
 ],
 '[[Active listening always reflects back before offering a solution. ~~ Active listening hamesha solution dene se pehle reflect back karta hai.]]',
 '[[Reflecting the problem back, then asking a clarifying question, confirms understanding before jumping to advice. ~~ Problem ko reflect back karna, phir clarifying question poochna, advice se pehle understanding confirm karta hai.]]');

};
