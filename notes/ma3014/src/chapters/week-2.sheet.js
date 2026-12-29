const mem={
 inverse:'[[X = F^{-1}(U) has distribution F, for continuous increasing F. ~~ X = F^{-1}(U) ka distribution F, continuous increasing F ke liye.]]',
 composition:'[[Mixture: pick component by weight, then sample that component. ~~ Mixture: weight se component chuno, phir usi component se sample karo.]]'};
module.exports={mem,sheet:[['Inverse transform and composition',[
 ['Inverse transform','[[X = F^-1(U) ~~ X = F^-1(U)]]','X=F^{-1}(U)','inverse','inverse'],
 ['Exponential example','[[closed form ~~ closed form]]','X=-\\ln(1-U)/\\lambda','inverse','inverse'],
 ['Composition','[[mixture sampling ~~ mixture sampling]]','f=\\sum p_kf_k','composition','composition']]]],
mistakes:['[[Using inverse transform on a density that has no closed-form inverse CDF. ~~ Aise density par inverse transform istemaal karna jiska closed-form inverse CDF nahi.]]','[[Averaging mixture components instead of choosing one per draw. ~~ Mixture components average karna, har draw mein ek chunne ki jagah.]]']};
