const mem={
 lloyd:"[[Assign, average, repeat. ~~ Assign, average, dohrao.]]",
 conv:"[[Stops for sure, but maybe at a local minimum. ~~ Rukta zaroor hai, par shayad local minimum par.]]",
 pp:"[[Weight by squared distance. ~~ Squared doori se weight.]]",
 choose:"[[Look for the elbow. ~~ Elbow dhoondo.]]"};
module.exports={mem,sheet:[["K-means",[
 ["Objective","k clusters","\\sum_i\\|x_i-\\mu_{z_i}\\|^2","lloyd","kmeans"],
 ["Assign","step 1","z_i=\\arg\\min_k\\|x_i-\\mu_k\\|","lloyd","kmeans"],
 ["Update","step 2","\\mu_k=\\text{mean of cluster }k","lloyd","kmeans"],
 ["Boundary","[[two means ~~ do means]]","=perpendicular bisector","conv","converge"],
 ["K-means++","[[next centre ~~ agla centre]]","D(x)^2/\\sum D^2","pp","init"],
 ["Pick k","[[model choice ~~ model chunaav]]","=elbow or penalised objective","choose","choosek"]]]],
mistakes:["[[Updating a mean before all points are assigned. ~~ Saare points assign hone se pehle mean badalna.]]","[[Using distance instead of squared distance in K-means++. ~~ K-means++ mein squared ki jagah seedhi doori.]]","[[Claiming the result is globally best. ~~ Nateeje ko global best kehna.]]"]};
