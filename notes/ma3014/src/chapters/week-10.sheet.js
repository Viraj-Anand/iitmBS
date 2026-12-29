const mem={
 em:'[[E-step: expect the missing part. M-step: maximise as if known. ~~ E-step: missing hisse ki expectation. M-step: jaani-maani maan kar maximise.]]',
 mixtures:'[[Responsibility is a soft (probabilistic) cluster assignment. ~~ Responsibility ek soft (probabilistic) cluster assignment.]]'};
module.exports={mem,sheet:[['The EM algorithm',[
 ['E-step','[[expectation given data ~~ data ko dekh kar expectation]]','E[\\ell_{complete}\\mid X,\\theta^{(t)}]','em','em'],
 ['M-step','[[maximise over theta ~~ theta par maximise]]','\\theta^{(t+1)}=\\arg\\max Q','em','em'],
 ['Responsibility','[[soft cluster probability ~~ soft cluster probability]]','r_{ik}=\\tfrac{d_k(x_i)}{\\sum_jd_j(x_i)}','mixtures','mixtures']]]],
mistakes:['[[Treating EM cluster assignments as hard labels instead of probabilities. ~~ EM cluster assignments ko hard labels maanna, probabilities nahi.]]','[[Thinking the E-step produces final parameter estimates by itself. ~~ E-step akele hi aakhri parameter estimates deta, aisa sochna.]]']};
