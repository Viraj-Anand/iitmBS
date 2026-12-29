const mem={
 forward:'[[Signal root alpha bar, noise root of 1 minus alpha bar. ~~ Signal root alpha bar, noise root (1 minus alpha bar).]]',
 reverse:'[[Start from noise, T small learned steps. ~~ Noise se shuru, T chhote seekhe steps.]]',
 unet:'[[Same size in and out; time added per channel. ~~ Input output same size; time har channel par.]]'};
module.exports={mem,sheet:[['Diffusion',[
 ['One step','[[forward ~~ forward]]','\\mathcal N(\\sqrt{1-\\beta_t}x_{t-1},\\beta_tI)','forward','forward'],
 ['Jump','[[any t ~~ koi bhi t]]','x_t=\\sqrt{\\bar\\alpha_t}x_0+\\sqrt{1-\\bar\\alpha_t}\\epsilon','forward','forward'],
 ['Reverse','[[sampling ~~ sampling]]','p_\\theta(x_{t-1}|x_t)','reverse','reverse'],
 ['U-Net','[[noise predictor ~~ noise predictor]]','\\epsilon_\\theta(x_t,t)','unet','unet']]]],
mistakes:['[[Forgetting the square roots. ~~ Square root bhoolna.]]','[[Saying the forward process is learned. ~~ Forward ko seekha hua kehna.]]','[[Calling diffusion sampling as fast as a GAN. ~~ Diffusion sampling ko GAN jitna tez kehna.]]']};
