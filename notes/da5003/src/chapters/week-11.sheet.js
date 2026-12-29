const mem={
 response:'[[Truth with p; correct by 2p minus 1. ~~ p se sach; 2p minus 1 se sudhaaro.]]',
 definition:'[[Neighbouring data, ratio at most e to epsilon. ~~ Padosi data, ratio zyada se zyada e^epsilon.]]',
 laplace:'[[Noise scale: sensitivity over epsilon. ~~ Noise scale: sensitivity bataa epsilon.]]'};
module.exports={mem,sheet:[['Privacy',[
 ['Randomized response','[[local ~~ local]]','\\hat\\pi=\\dfrac{\\hat q-(1-p)}{2p-1}','response','response'],
 ['Definition','[[guarantee ~~ guarantee]]','e^{\\epsilon}','definition','definition'],
 ['Laplace','[[numeric queries ~~ number queries]]','Lap(\\Delta/\\epsilon)','laplace','laplace']]]],
mistakes:['[[Thinking larger epsilon is more private. ~~ Bade epsilon ko zyada private sochna.]]','[[Using the raw yes fraction as the estimate. ~~ Raw yes fraction ko andaaza maanna.]]','[[Scaling noise with n instead of the sensitivity. ~~ Sensitivity ke bajaye n se noise.]]']};
