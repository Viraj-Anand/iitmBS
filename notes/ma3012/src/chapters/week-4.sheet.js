const mem={
 classify:'[[Full rank needs linearly independent columns of X. ~~ Full rank ke liye X ke columns linearly independent chahiye.]]',
 lsq:'[[beta-hat = (X^TX)^{-1} X^Ty, hat matrix projects y. ~~ beta-hat = (X^TX)^{-1} X^Ty, hat matrix y ko project karta.]]'};
module.exports={mem,sheet:[['Least squares and normal equations',[
 ['Normal equations','[[set derivative to zero ~~ derivative zero rakho]]','X^TX\\beta=X^Ty','lsq','lsq'],
 ['Solution','[[when invertible ~~ invertible ho to]]','\\hat\\beta=(X^TX)^{-1}X^Ty','lsq','lsq'],
 ['Hat matrix','[[projection ~~ projection]]','H=X(X^TX)^{-1}X^T','lsq','lsq']]]],
mistakes:['[[Assuming X^TX is always invertible. ~~ X^TX hamesha invertible maan lena.]]','[[Mixing up which component of beta-hat is the slope. ~~ Beta-hat mein kaunsa slope hai, ghalat-fehmi.]]']};
