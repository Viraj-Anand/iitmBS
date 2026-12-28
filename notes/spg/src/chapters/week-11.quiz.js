module.exports=({group,num,mcq,multiq,mc})=>{

mc('first','[[Before writing any code, an engineer estimates that the system will need about a gigabyte of memory and decides to check that first. What does this show? ~~ Code likhne se pehle ek engineer andaza lagata hai ki system ko lagbhag ek GB memory chahiye aur woh pehle use check karne ka faisla karta hai. Yeh kya dikhata hai?]]',[
 ['[[Engineering sense: a rough estimate guides where to look first ~~ Engineering sense: rough estimate batata hai pehle kahan dekhna hai]]',1,'[[Right \u2014 a quick estimate narrows the search before detailed work starts. ~~ Sahi \u2014 jaldi ka andaza detailed kaam shuru hone se pehle search chhota kar deta hai.]]'],
 ['[[Random guessing with no reasoning behind it ~~ Bina reasoning ke random guessing]]',0,'[[The estimate is a reasoned starting point, not a guess. ~~ Andaza ek reasoned starting point hai, guess nahi.]]'],
 ['[[Avoiding the work altogether ~~ Kaam ko poori tarah avoid karna]]',0,'[[The engineer is planning to check the risky part, which is the opposite of avoidance. ~~ Engineer risky part check karne ki plan kar raha hai, jo avoidance ka ulta hai.]]']
],
'[[Ask what the estimate is for and why it is checked first. ~~ Poocho ki andaza kis cheez ke liye hai aur pehle kyun check hota hai.]]',
'[[A rough number that guides where you look first is the core of engineering sense. ~~ Ek rough number jo batata hai pehle kahan dekhna hai, woh engineering sense ka core hai.]]');

mcq('Useful feedback','collab','[[Which feedback on a teammate\'s code is most useful? ~~ Teammate ke code pe kaunsa feedback sabse kaam ka hai?]]',[
 ['[[This function fails when the list is empty; a guard clause would fix it ~~ Yeh function empty list pe fail hota hai; ek guard clause isko fix karega]]',1,'[[Specific, about the work, and it suggests a fix. ~~ Specific hai, kaam ke baare mein hai, aur fix bhi suggest karta hai.]]'],
 ['[[You are careless with your code ~~ Tum apne code mein laparwah ho]]',0,'[[This criticises the person, and gives no detail to act on. ~~ Yeh insaan ki aalochana karta hai aur koi detail nahi deta jis pe action le saken.]]'],
 ['[[This is wrong, I don\'t know why ~~ Yeh galat hai, mujhe nahi pata kyun]]',0,'[[It names no problem, so the teammate cannot act on it. ~~ Isme koi problem named nahi, toh teammate action nahi le sakta.]]']
],
'[[Good feedback names the work and the problem clearly. ~~ Achha feedback kaam aur problem ko saaf naam deta hai.]]',
'[[Specific feedback about the work, with a suggested fix, is useful; criticism of the person is not. ~~ Kaam ke baare mein specific feedback, suggested fix ke saath, kaam ka hai; insaan ki aalochana nahi.]]');

multiq('Breaking down work','breaking','[[Which of these are good ways to break a large problem down? ~~ In mein se kaunse badi problem ko todne ke achhe tareeke hain?]]',[
 ['[[Split the goal into steps small enough to test ~~ Goal ko itne chhote steps mein todo ki test ho sake]]',1],
 ['[[Test the part you are least sure about first ~~ Sabse kam sure part ko pehle test karo]]',1],
 ['[[Leave the risky part for the very end ~~ Risky part ko bilkul aakhir ke liye chhod do]]',0],
 ['[[Build everything before testing any of it ~~ Kuch bhi test kiye bina sab kuch bana do]]',0]
],
'[[Break goals into testable steps and test the risky parts early. ~~ Goals ko testable steps mein todo aur risky parts jaldi test karo.]]',
'[[Early testing of risky parts saves the most time, because late-found errors cost everything built on top. ~~ Risky parts ka jaldi test sabse zyada time bachata hai, kyunki der se mili galtiyan upar bani har cheez ko barbaad karti hain.]]');

};
