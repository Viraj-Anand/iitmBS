const mem={
 task:'[[Degrade good images to make pairs. ~~ Acchi images bigaad kar jodiyan.]]',
 psnr:'[[10 log10 of MAX squared over MSE. ~~ 10 log10 (MAX square bataa MSE).]]',
 shuffle:'[[C r squared channels become C at r times size. ~~ C r square channels se r guna size par C.]]',
 srgan:'[[Content plus adversarial: sharper. ~~ Content plus adversarial: teekha.]]',
 restore:'[[Multi stage refinement; large kernel depthwise. ~~ Kai stage sudhaar; bada kernel depthwise.]]'};
module.exports={mem,sheet:[['Super resolution',[
 ['Data','[[pairs ~~ jodiyan]]','=downsample, noise, blur','task','task'],
 ['PSNR','[[quality ~~ quality]]','10\\log_{10}\\dfrac{MAX^2}{MSE}','psnr','psnr'],
 ['Pixel shuffle','[[upsampling ~~ upsampling]]','Cr^2\\to C','shuffle','shuffle'],
 ['SRGAN','[[losses ~~ losses]]','=content, adversarial','srgan','srgan'],
 ['MPRNet','[[restoration ~~ restoration]]','=stages, attention','restore','restore']]]],
mistakes:['[[Using MAX instead of MAX squared in PSNR. ~~ PSNR mein MAX square ke bajaye MAX.]]','[[Multiplying channels by r instead of r squared. ~~ Channels ko r square ke bajaye r se.]]','[[Treating higher PSNR as always better looking. ~~ Zyada PSNR ko hamesha behtar dikhna maanna.]]']};
