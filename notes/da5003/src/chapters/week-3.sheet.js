const mem={
 family:'[[Near collide at least p1, far at most p2. ~~ Paas kam se kam p1, door zyada se zyada p2.]]',
 andor:'[[K is AND, L is OR. ~~ K AND, L OR.]]',
 families:'[[Hyperplane: 1 minus angle over pi. ~~ Hyperplane: 1 minus angle bataa pi.]]'};
module.exports={mem,sheet:[['LSH',[
 ['Sensitivity','[[good family ~~ accha parivaar]]','p_1\\gt p_2','family','family'],
 ['Candidate','[[K and L ~~ K aur L]]','1-(1-p^K)^L','andor','andor'],
 ['Quality','[[compare families ~~ parivaar tulna]]','\\rho=\\ln(1/p_1)/\\ln(1/p_2)','[[Smaller is better. ~~ Chhota behtar.]]','family'],
 ['Hyperplane','[[angles ~~ angles]]','1-\\theta/\\pi','families','families']]]],
mistakes:['[[Swapping K and L. ~~ K aur L ulta.]]','[[Computing p to the L inside. ~~ Andar p ki power L.]]','[[Thinking more tables lower false positives. ~~ Zyada tables se false positive kam sochna.]]']};
