const mem={
 ratio:'[[Ratio-of-uniforms needs no normalising constant of f. ~~ Ratio-of-uniforms ko f ka normalising constant chahiye nahi.]]',
 multivariate:'[[Factor the joint density into a chain of conditionals. ~~ Joint density ko conditionals ki chain mein todo.]]'};
module.exports={mem,sheet:[['Ratio-of-uniforms and multivariate sampling',[
 ['Ratio-of-uniforms','[[region ~~ region]]','0<u\\le\\sqrt{f(v/u)}','ratio','ratio'],
 ['Return value','[[x = v/u ~~ x = v/u]]','x=v/u','ratio','ratio'],
 ['Conditional chain','[[factor the joint ~~ joint ko todo]]','f(x_1)f(x_2|x_1)\\cdots','multivariate','multivariate']]]],
mistakes:['[[Trying to sample a joint density directly instead of factoring it. ~~ Joint density ko seedha sample karna, todne ki jagah.]]','[[Forgetting that the ratio-of-uniforms bounding box must enclose the whole region. ~~ Bhool jaana ki ratio-of-uniforms ka bounding box poore region ko gherna chahiye.]]']};
