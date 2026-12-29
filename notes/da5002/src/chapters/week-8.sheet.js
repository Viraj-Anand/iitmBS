const mem={
 loss:'[[Predict the noise; squared error. ~~ Noise predict karo; squared error.]]',
 mean:'[[Subtract scaled noise, divide by root alpha. ~~ Scaled noise ghatao, root alpha se bhaag.]]',
 loop:'[[T down to 1, no noise at the end. ~~ T se 1 tak, aakhir mein noise nahi.]]'};
module.exports={mem,sheet:[['DDPM',[
 ['Loss','[[training ~~ training]]','\\|\\epsilon-\\epsilon_\\theta(x_t,t)\\|^2','loss','loss'],
 ['Mean','[[reverse step ~~ reverse step]]','\\tfrac{1}{\\sqrt{\\alpha_t}}(x_t-\\tfrac{\\beta_t}{\\sqrt{1-\\bar\\alpha_t}}\\epsilon_\\theta)','mean','mean'],
 ['Clean estimate','[[from noise ~~ noise se]]','\\hat x_0=\\dfrac{x_t-\\sqrt{1-\\bar\\alpha_t}\\epsilon_\\theta}{\\sqrt{\\bar\\alpha_t}}','mean','mean'],
 ['Sampling','[[inference ~~ inference]]','x_T\\to x_0','loop','loop']]]],
mistakes:['[[Mixing alpha_t with alpha bar_t. ~~ alpha_t aur alpha bar_t milana.]]','[[Using the sum where the mean is asked. ~~ Mean ki jagah sum.]]','[[Adding noise at the final step. ~~ Aakhri step par noise jodna.]]']};
