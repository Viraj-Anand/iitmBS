module.exports=({mc,mcq,multiq,group})=>{

mc('first',
 '[[Two friends each earn the same salary for the same years, but one starts saving at 23 and the other at 33. Why does the course stress starting early, even if the later saver saves more per month? ~~ Do friends same salary same years ke liye kamaate hain, par ek 23 saal mein saving shuru karta hai aur doosra 33 mein. Course early start par kyun zor deta hai, chahe baad wala har mahine zyada bhi save kare?]]',
 [
  ['[[The early saver\'s money compounds for more years, so returns themselves start earning returns sooner ~~ Early saver ka paisa zyada saalon ke liye compound hota hai, toh returns khud jaldi returns kamaane lagte hain]]',1,
   '[[Right \u2014 compounding means time in the market matters as much as, or more than, the amount saved each month. ~~ Sahi \u2014 compounding matlab market mein time utna hi, ya usse zyada, matter karta hai jitna har mahine save kiya gaya amount.]]'],
  ['[[The early saver definitely earns a higher salary over their career ~~ Early saver definitely apne career mein zyada salary kamaata hai]]',0,
   '[[Starting to save earlier says nothing about career salary growth, the advantage here is purely about compounding time. ~~ Jaldi saving shuru karna career salary growth ke baare mein kuch nahi batata, yahan advantage sirf compounding time ke baare mein hai.]]'],
  ['[[Banks offer better interest rates to younger savers ~~ Banks younger savers ko better interest rates dete hain]]',0,
   '[[Interest rates don\'t depend on the saver\'s age, the advantage comes from how long the money has to compound. ~~ Interest rates saver ki age par depend nahi karte, advantage iska hai ki paisa kitne time tak compound hota hai.]]']
 ],
 '[[Think about what compounding rewards: the amount, the rate, or the number of years invested? ~~ Socho compounding kya reward karta hai: amount, rate, ya invest kiye gaye saalon ki sankhya?]]',
 '[[The number of years invested has an outsized effect on compounding, starting early gives it more time to work. ~~ Invest kiye gaye saalon ki sankhya ka compounding par outsized effect hota hai, jaldi shuru karne se usse zyada time milta hai kaam karne ke liye.]]');

group('[[CAGR, IRR, NPV and Payback ~~ CAGR, IRR, NPV aur Payback]]');

mcq('CAGR vs IRR','compound',
 '[[A project has cash flowing in and out at several points over 5 years, not just a start and an end value. Which metric correctly accounts for the timing and size of each of these flows? ~~ Ek project mein 5 saal mein kai points par cash flow aata-jaata hai, sirf ek start aur end value nahi. Konsa metric in sab flows ki timing aur size ko correctly account karta hai?]]',
 [
  ['[[IRR \u2014 the discount rate that makes NPV zero, which considers timing and size of flows ~~ IRR \u2014 woh discount rate jo NPV ko zero banata hai, jo flows ki timing aur size consider karta hai]]',1,
   '[[Right \u2014 unlike CAGR, IRR accounts for the timing and size of intermediate cash flows, making it right for this case. ~~ Sahi \u2014 CAGR ke unlike, IRR beech ke cash flows ki timing aur size account karta hai, isliye yeh is case ke liye sahi hai.]]'],
  ['[[CAGR \u2014 assumes a constant growth rate from start to end ~~ CAGR \u2014 start se end tak ek constant growth rate assume karta hai]]',0,
   '[[CAGR does not account for any intermediate cash flows, only a beginning and ending value, so it misses what happens in between. ~~ CAGR beech ke kisi bhi cash flow ko account nahi karta, sirf ek beginning aur ending value, toh yeh beech mein kya hota hai miss kar deta hai.]]'],
  ['[[Payback Period \u2014 time to recover the initial investment ~~ Payback Period \u2014 initial investment recover karne ka time]]',0,
   '[[Payback Period ignores the time value of money and does not weigh when each cash flow happens, it only measures when the total is recovered. ~~ Payback Period money ki time value ignore karta hai aur yeh weigh nahi karta ki har cash flow kab hota hai, yeh sirf measure karta hai total kab recover hota hai.]]']
 ],
 '[[Think about which metric looks only at a start and end value, versus which considers every cash flow in between. ~~ Socho konsa metric sirf start aur end value dekhta hai, versus konsa beech ke har cash flow ko consider karta hai.]]',
 '[[IRR is the discount rate that makes NPV equal to zero, and it is the right tool when there are multiple cash flows over time, since CAGR assumes a constant rate and ignores intermediate flows. ~~ IRR woh discount rate hai jo NPV ko zero ke barabar banata hai, aur yeh sahi tool hai jab time ke saath multiple cash flows hon, kyunki CAGR ek constant rate assume karta hai aur beech ke flows ignore karta hai.]]');

mcq('Payback Period weakness','compound',
 '[[What is the main weakness of using Payback Period alone to evaluate an investment? ~~ Sirf Payback Period use karke ek investment evaluate karne ki main weakness kya hai?]]',
 [
  ['[[It ignores the time value of money entirely ~~ Yeh money ki time value ko bilkul ignore karta hai]]',1,
   '[[Right \u2014 a rupee recovered in year 5 is treated the same as a rupee recovered in year 1, which is the core weakness. ~~ Sahi \u2014 year 5 mein recover hua rupee year 1 jaisa hi treat hota hai, yahi core weakness hai.]]'],
  ['[[It is too complicated to calculate for most investors ~~ Yeh zyadatar investors ke liye calculate karna bahut complicated hai]]',0,
   '[[Payback Period is actually simple to calculate, that is not its weakness, ignoring the time value of money is. ~~ Payback Period actually calculate karna simple hai, yeh iski weakness nahi hai, money ki time value ignore karna hai.]]'],
  ['[[It only applies to equity investments, not debt or property ~~ Yeh sirf equity investments par apply hota hai, debt ya property par nahi]]',0,
   '[[Payback Period can be applied to any investment or project, that is not where its limitation lies. ~~ Payback Period kisi bhi investment ya project par apply ho sakta hai, iski limitation yahan nahi hai.]]']
 ],
 '[[Think about whether a rupee recovered early is treated differently from a rupee recovered late. ~~ Socho ki jaldi recover hua rupee aur der se recover hua rupee alag treat hota hai ya nahi.]]',
 '[[Payback Period is simple but ignores the time value of money, treating early and late recovery as equivalent. ~~ Payback Period simple hai par money ki time value ignore karta hai, jaldi aur der se recovery ko equivalent treat karta hai.]]');

group('[[Asset classes, mutual funds and tax ~~ Asset classes, mutual funds aur tax]]');

mcq('Asset class risk order','plan',
 '[[Ordering asset classes from lowest to highest risk, which sequence is correct? ~~ Asset classes ko sabse kam se sabse zyada risk ke order mein, konsa sequence sahi hai?]]',
 [
  ['[[Cash, then Fixed Income/Debt, then Property, then Equity ~~ Cash, phir Fixed Income/Debt, phir Property, phir Equity]]',1,
   '[[Right \u2014 this is the standard risk ordering: cash is lowest risk, equity is highest. ~~ Sahi \u2014 yeh standard risk ordering hai: cash sabse kam risk hai, equity sabse zyada.]]'],
  ['[[Equity, then Property, then Fixed Income/Debt, then Cash ~~ Equity, phir Property, phir Fixed Income/Debt, phir Cash]]',0,
   '[[This is the order reversed, equity is actually the highest-risk asset class, not the lowest. ~~ Yeh order reverse hai, equity actually sabse zyada risk wali asset class hai, sabse kam nahi.]]'],
  ['[[Property, then Cash, then Equity, then Fixed Income/Debt ~~ Property, phir Cash, phir Equity, phir Fixed Income/Debt]]',0,
   '[[This mixes up the standard order, which runs cash, fixed income/debt, property, then equity. ~~ Yeh standard order ko mix up karta hai, jo cash, fixed income/debt, property, phir equity chalta hai.]]']
 ],
 '[[Think about which asset class has the most guaranteed, stable value, and which has the most upside and downside. ~~ Socho konsi asset class ki value sabse guaranteed-stable hai, aur konsi ka upside-downside sabse zyada hai.]]',
 '[[The standard risk order, lowest to highest, is Cash, Fixed Income/Debt, Property, Equity. ~~ Standard risk order, sabse kam se sabse zyada, hai Cash, Fixed Income/Debt, Property, Equity.]]');

mcq('Tax regime decision','basics',
 '[[A new employee ignores the old-vs-new tax regime choice and just accepts whatever the company\'s payroll system defaults to, every year. What does the course suggest about this? ~~ Ek new employee old-vs-new tax regime ke choice ko ignore karta hai aur jo bhi company ka payroll system default karta hai woh accept kar leta hai, har saal. Course isse kya suggest karta hai?]]',
 [
  ['[[This is a decision worth actively making each year, since it directly affects take-home pay ~~ Yeh ek decision hai jo har saal actively lena chahiye, kyunki yeh directly take-home pay affect karta hai]]',1,
   '[[Right \u2014 the regime choice and understanding deductions is something to actively decide, not default on. ~~ Sahi \u2014 regime choice aur deductions samajhna kuch aisa hai jo actively decide karna chahiye, default pe nahi chhodna.]]'],
  ['[[It doesn\'t matter which regime is picked, since tax works out the same either way ~~ Koi farak nahi padta kaunsa regime pick hua, kyunki tax dono tarah se same aata hai]]',0,
   '[[The regimes can result in different take-home pay depending on someone\'s deductions and income, it does matter which is chosen. ~~ Regimes alag take-home pay de sakte hain kisi ke deductions aur income ke hisaab se, kaunsa choose hua yeh matter karta hai.]]'],
  ['[[Only entrepreneurs need to think about tax regimes, not salaried employees ~~ Sirf entrepreneurs ko tax regimes ke baare mein sochna chahiye, salaried employees ko nahi]]',0,
   '[[The course applies this to anyone earning an income, salaried or not, it is not an entrepreneur-only concern. ~~ Course isse har kamaane wale par apply karta hai, salaried ho ya na ho, yeh sirf entrepreneur ka concern nahi hai.]]']
 ],
 '[[Think about whether a yearly financial decision should be left to a default, or actively chosen. ~~ Socho ki ek yearly financial decision default par chhodna chahiye, ya actively choose karna chahiye.]]',
 '[[Understanding your tax slab, deductions and the regime choice directly affects take-home pay, it\'s worth actively deciding each year. ~~ Apna tax slab, deductions aur regime choice samajhna directly take-home pay affect karta hai, yeh har saal actively decide karne layak hai.]]');

multiq('Good asset allocation','plan',
 '[[Which of these reflect good asset allocation, as the course describes it? ~~ In mein se kaunse achhi asset allocation reflect karte hain, jaise course describe karta hai?]]',
 [
  ['[[Spreading savings across cash, debt, property and equity based on goals and risk tolerance ~~ Goals aur risk tolerance ke hisaab se savings ko cash, debt, property aur equity mein phaelaana]]',1],
  ['[[Putting all savings into one fixed deposit because it feels the safest ~~ Sab savings ek fixed deposit mein daal dena kyunki woh sabse safe lagta hai]]',0],
  ['[[Reviewing allocation periodically as goals and risk tolerance change ~~ Goals aur risk tolerance badalne par allocation ko periodically review karna]]',1],
  ['[[Choosing investments purely based on what a friend recommended, without considering your own goals ~~ Sirf ek friend ne jo recommend kiya uske basis par investments choose karna, apne goals consider kiye bina]]',0]
 ],
 '[[Good asset allocation is about spreading risk according to your own goals and tolerance, not chasing one safe option or someone else\'s choice. ~~ Achhi asset allocation apne goals aur tolerance ke hisaab se risk phailaane ke baare mein hai, ek safe option ya kisi aur ki choice ke peeche bhaagne ke baare mein nahi.]]',
 '[[Spreading across asset classes based on your own goals, and revisiting that over time, is good allocation, concentrating in one safe option or copying someone else\'s choice usually leaves money on the table. ~~ Apne goals ke hisaab se asset classes mein phaelaana, aur time ke saath revisit karna, achhi allocation hai, ek safe option mein concentrate karna ya kisi aur ki choice copy karna usually paisa table par chhod deta hai.]]');

};
