const mem={
 trouble:'[[No overlap: JSD flat, gradient gone. ~~ Overlap nahi: JSD flat, gradient gayab.]]',
 wgan:'[[Least mass times distance. ~~ Sabse kam mass guna doori.]]',
 lipschitz:'[[Clip, penalise the gradient, or spectral norm. ~~ Clip, gradient penalty, ya spectral norm.]]',
 bigan:'[[Judge pairs (x, E(x)) against (G(z), z). ~~ Jodi (x, E(x)) banaam (G(z), z).]]',
 fid:'[[Lower is better: mean shift plus spread mismatch. ~~ Kam behtar: mean shift plus spread.]]'};
module.exports={mem,sheet:[['GAN variants',[
 ['Failure','[[training trouble ~~ training dikkat]]','=vanishing gradient, mode collapse','trouble','trouble'],
 ['W1','[[critic ~~ critic]]','\\sup_{\\|f\\|_L\\le1}\\mathbb E_Pf-\\mathbb E_Qf','wgan','wgan'],
 ['Lipschitz','[[constraint ~~ shart]]','=clip, gradient penalty, spectral norm','lipschitz','lipschitz'],
 ['BiGAN','[[get z back ~~ z wapas]]','(x,E(x))\\ \\text{vs}\\ (G(z),z)','bigan','bigan'],
 ['FID 1D','[[evaluation ~~ evaluation]]','(\\mu_r-\\mu_g)^2+(\\sigma_r-\\sigma_g)^2','fid','fid']]]],
mistakes:['[[Reading the critic score as a probability. ~~ Critic score ko probability samajhna.]]','[[Calling a higher FID better. ~~ Zyada FID ko accha kehna.]]','[[Counting transported mass without the distance. ~~ Doori ke bina mass ginna.]]']};
