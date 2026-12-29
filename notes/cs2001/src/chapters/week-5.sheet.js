const mem={
 armstrong:'[[Reflexive, augment, transit. ~~ Reflexivity, augmentation, transitivity.]]',
 closure:'[[Grow the set until no rule adds anything. ~~ Set tab tak badhao jab tak koi rule kuch na jode.]]',
 cover:'[[Split the right, trim the left, drop the extra rules. ~~ Right todo, left chhanto, fuzool rules hatao.]]',
 lossless:'[[The shared part must be a key of one side. ~~ Common hissa kisi ek taraf ki key ho.]]'};
module.exports={mem,sheet:[['Dependencies',[
 ['Armstrong','[[derive rules ~~ rules nikalo]]','=reflexivity, augmentation, transitivity','armstrong','fd'],
 ['Closure','[[find keys ~~ keys dhoondo]]','X^{+}=R\\iff X\\text{ is a superkey}','closure','closure'],
 ['Superkeys of one key','[[count ~~ gino]]','2^{\\,n-k}','[[n attributes, key size k. ~~ n attributes, key size k.]]','closure'],
 ['Canonical cover','[[smallest set ~~ sabse chhota set]]','=single right sides, no extraneous, no redundant','cover','cover']]],
 ['Decomposition',[
 ['Lossless','[[no false rows ~~ galat rows nahi]]','(R_1\\cap R_2)\\to R_1\\ \\text{or}\\ \\to R_2','lossless','decomp'],
 ['Preserving','[[check without join ~~ bina join check]]','(F_1\\cup F_2)^{+}=F^{+}','[[Every rule still follows. ~~ Har rule ab bhi nikle.]]','decomp']]]],
mistakes:['[[Applying a rule when only part of its left side is present. ~~ Left side ka sirf hissa hone par rule laga dena.]]','[[Stopping after finding one candidate key. ~~ Ek candidate key milte hi ruk jaana.]]','[[Thinking a lossy join loses rows. ~~ Samajhna ki lossy join mein rows kam hoti hain.]]']};
