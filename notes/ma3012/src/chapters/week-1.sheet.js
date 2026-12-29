const mem={
 basics:'[[Variance divides by n - 1 for an unbiased estimate. ~~ Variance n - 1 se baantta, unbiased estimate ke liye.]]',
 viz:'[[geom_point raw, geom_smooth trend, geom_boxplot spread. ~~ geom_point kaccha, geom_smooth trend, geom_boxplot spread.]]'};
module.exports={mem,sheet:[['Basic statistics and R',[
 ['Mean','[[centre ~~ beech]]','\\bar x=\\tfrac1n\\sum x_i','basics','basics'],
 ['Variance','[[spread, unbiased ~~ spread, unbiased]]','s^2=\\tfrac1{n-1}\\sum(x_i-\\bar x)^2','basics','basics'],
 ['ggplot2','[[layers ~~ layers]]','ggplot(data,aes(x,y))+geom\\_...','viz','viz']]]],
mistakes:['[[Dividing sample variance by n instead of n - 1. ~~ Sample variance n se baantna, n - 1 se nahi.]]','[[Confusing geom_point with geom_smooth. ~~ geom_point aur geom_smooth mein ghalat-fehmi.]]']};
