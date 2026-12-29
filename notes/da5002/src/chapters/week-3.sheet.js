const mem={
 size:'[[(in - 1) stride - 2 pad + kernel. 4, 2, 1 doubles. ~~ (in - 1) stride - 2 pad + kernel. 4, 2, 1 dugna.]]',
 cgan:'[[y picks what, z picks which. ~~ y kya, z kaunsa.]]'};
module.exports={mem,sheet:[['DCGAN and cGAN',[
 ['Transposed conv','[[upsampling ~~ upsampling]]','(i-1)s-2p+k','size','size'],
 ['Conditional GAN','[[controlled samples ~~ control wale samples]]','D(x,y),\\ G(z,y)','cgan','cgan'],
 ['Label channels','[[image critic ~~ image critic]]','(c+K)HW','[[One map per class. ~~ Har class ka ek map.]]','cgan']]]],
mistakes:['[[Using the ordinary convolution size formula for upsampling. ~~ Upsampling mein aam convolution formula.]]','[[Conditioning only the generator. ~~ Sirf generator ko condition.]]','[[Augmenting in a way that changes the label. ~~ Label badalne wala augmentation.]]']};
