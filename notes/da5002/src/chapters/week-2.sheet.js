const mem={
 value:'[[D maximises, G minimises; G uses ln D(G(z)) in practice. ~~ D badhata, G ghatata; practice mein G ln D(G(z)) use karta hai.]]',
 optimal:'[[Data over data plus generator. At the optimum 0.5. ~~ Data bataa data plus generator. Optimum par 0.5.]]',
 code:'[[Loop count tells who trains more; detach protects G. ~~ Loop count batata hai kaun zyada train; detach G ko bachata hai.]]'};
module.exports={mem,sheet:[['GAN',[
 ['Value','[[the game ~~ khel]]','\\mathbb E\\ln D(x)+\\mathbb E\\ln(1-D(G(z)))','value','value'],
 ['Best D','[[fixed G ~~ G fixed]]','\\dfrac{p_x}{p_x+p_g}','optimal','optimal'],
 ['At optimum','[[p g equals p x ~~ p g = p x]]','V=-\\ln 4','[[JSD is zero. ~~ JSD zero.]]','optimal'],
 ['Parameters','[[linear layer ~~ linear layer]]','in\\cdot out+out','code','code']]]],
mistakes:['[[Saying G is trained on real images. ~~ Ye kehna ki G asli images par train hota hai.]]','[[Descending instead of ascending for D. ~~ D ke liye ascent ke bajaye descent.]]','[[Taking the generator loss as zero at the optimum. ~~ Optimum par generator loss zero maanna.]]']};
