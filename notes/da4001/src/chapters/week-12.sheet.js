const mem={
 shap:'[[Base plus all SHAP values gives the prediction. ~~ Base plus saari SHAP values = prediction.]]',
 fair:'[[Compare rates per group, and check proxies. ~~ Har group ke rates dekho, aur proxies check karo.]]'};
module.exports={mem,sheet:[['Explain and check',[
 ['SHAP','[[fair credit ~~ sahi credit]]','f(x)=\\phi_0+\\sum_i\\phi_i','shap','shap'],
 ['LIME','[[local surrogate ~~ local nakal]]','=perturb, predict, fit simple model','[[Local only. ~~ Sirf local.]]','lime'],
 ['Parity','[[approval rates ~~ approval rates]]','|P(\\hat y{=}1|A)-P(\\hat y{=}1|B)|','fair','fair'],
 ['Privacy','[[personal data ~~ niji data]]','=minimum, consent, access control','[[Names alone are not enough. ~~ Sirf naam hatana kaafi nahi.]]','privacy']]]],
mistakes:['[[Reading a local explanation as a global rule. ~~ Local explanation ko global rule samajhna.]]','[[Comparing counts instead of rates between groups. ~~ Groups mein rates ke bajaye counts compare karna.]]','[[Choosing the metric after seeing the results. ~~ Result dekhkar metric chunna.]]']};
