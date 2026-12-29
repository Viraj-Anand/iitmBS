const mem={
 generative:"[[Prior times likelihood. ~~ Prior guna likelihood.]]",
 estimate:"[[Count and divide; add 1 and 2 to smooth. ~~ Gino aur bhaag do; smooth ke liye 1 aur 2 jodo.]]",
 predict:"[[p if present, one minus p if absent. ~~ Ho to p, na ho to 1 minus p.]]",
 gaussian:"[[Same covariance, straight boundary. ~~ Same covariance, seedhi seema.]]",
 limit:"[[Naive but useful. ~~ Bhola par kaam ka.]]"};
module.exports={mem,sheet:[["Naive Bayes",[
 ["Bayes rule","classify","P(y)P(x\\mid y)","generative","generative"],
 ["Smoothing","binary f","(c+1)/(n_y+2)","estimate","estimate"],
 ["Class score","binary x","p_y\\prod p_j^{f_j}(1-p_j)^{1-f_j}","predict","predict"],
 ["Weights","shared Σ","\\Sigma^{-1}(\\mu_1-\\mu_0)","gaussian","gaussian"],
 ["Assumption","[[given class ~~ class diye]]","=conditional independence","limit","limit"]]]],
mistakes:["[[Skipping the factor for absent features. ~~ Gayab features ka factor chhodna.]]","[[Forgetting the class prior. ~~ Class prior bhoolna.]]","[[Dividing by the whole data size instead of the class size. ~~ Class size ki jagah poore data se bhaag.]]"]};
