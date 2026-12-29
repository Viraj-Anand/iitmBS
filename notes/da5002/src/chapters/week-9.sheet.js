const mem={
 score:'[[Score is minus noise over root of 1 minus alpha bar. ~~ Score = minus noise bataa root(1 minus alpha bar).]]',
 cfg:'[[u plus w times (c minus u). ~~ u plus w guna (c minus u).]]',
 ddim:'[[Same network, deterministic option, fewer steps. ~~ Same network, deterministic, kam steps.]]'};
module.exports={mem,sheet:[['Sampling',[
 ['Score','[[noise view ~~ noise nazariya]]','-\\epsilon_\\theta/\\sqrt{1-\\bar\\alpha_t}','score','score'],
 ['CFG','[[follow a condition ~~ condition maano]]','\\epsilon_u+w(\\epsilon_c-\\epsilon_u)','cfg','cfg'],
 ['Latent diffusion','[[cheaper ~~ sasta]]','=diffuse in latent space','[[Decode once. ~~ Ek baar decode.]]','latent'],
 ['DDIM','[[fast sampling ~~ tez sampling]]','x_s=\\sqrt{\\bar\\alpha_s}\\hat x_0+\\sqrt{1-\\bar\\alpha_s}\\epsilon_\\theta','ddim','ddim']]]],
mistakes:['[[Mixing the two forms of guidance weight. ~~ Guidance weight ke do roop milana.]]','[[Thinking DDIM needs retraining. ~~ DDIM ke liye retraining sochna.]]','[[Dropping the minus in the score. ~~ Score mein minus chhodna.]]']};
