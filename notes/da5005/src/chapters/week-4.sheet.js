const mem={
 cfg:'[[Brackets optional, star repeats. ~~ Bracket optional, star repeat.]]',
 cky:'[[Normal form, small spans first, n cubed. ~~ Normal form, chhote span pehle, n ka cube.]]',
 dep:'[[One head per word; 2n transitions. ~~ Har shabd ka ek head; 2n transitions.]]',
 evaluate:'[[LAS needs head and label. ~~ LAS ko head aur label dono.]]',
 srl:'[[Who did what to whom. ~~ Kisne kya kiska kiya.]]'};
module.exports={mem,sheet:[['Parsing',[
 ['CFG','[[phrases ~~ phrases]]','S\\to NP\\;VP','cfg','cfg'],
 ['CKY','[[chart parsing ~~ chart parsing]]','O(n^3|G|)','cky','cky'],
 ['Dependency','[[head links ~~ head links]]','=shift, left arc, right arc','dep','dep'],
 ['UAS and LAS','[[evaluation ~~ evaluation]]','=correct heads, heads and labels','evaluate','evaluate'],
 ['SRL','[[roles ~~ roles]]','=agent, theme, beneficiary, instrument','srl','srl']]]],
mistakes:['[[Running CKY on rules with three children. ~~ Teen bachche wale rules par CKY.]]','[[Calling the indirect object the direct one. ~~ Indirect object ko direct kehna.]]','[[Computing LAS from labels alone. ~~ Sirf labels se LAS.]]']};
