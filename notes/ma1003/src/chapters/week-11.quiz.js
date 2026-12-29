module.exports=({group,num,mcq,multiq,mc})=>{
mc('hessian','[[For f = x squared y, what is the mixed partial f_xy? ~~ f = x ka square guna y ke liye mixed partial f_xy kya hai?]]',[
 ['2x',1,'[[Right. f_x is 2xy and its derivative in y is 2x. ~~ Sahi. f_x, 2xy hai aur uska y derivative 2x.]]'],
 ['2y',0,'[[That is f_xx, differentiating twice in x. ~~ Wo f_xx hai, x mein do baar differentiate karke.]]'],
 ['x squared',0,'[[That is only f_y, a first order partial. ~~ Wo sirf f_y hai, first order partial.]]']],
 '[[Differentiate in x first, then in y. ~~ Pehle x mein differentiate karo, phir y mein.]]','[[f_x = 2xy, so f_xy = 2x. ~~ f_x = 2xy, isliye f_xy = 2x.]]');
mc('extrema','[[At a critical point f_xx = -2, f_yy = -3 and f_xy = 1. What is the point? ~~ Ek critical point par f_xx = -2, f_yy = -3 aur f_xy = 1. Ye kaisa point hai?]]',[
 ['[[Local maximum ~~ Local maximum]]',1,'[[Right. D = 6 - 1 = 5 is positive and f_xx is negative. ~~ Sahi. D = 6 - 1 = 5 positive hai aur f_xx negative.]]'],
 ['[[Local minimum ~~ Local minimum]]',0,'[[A minimum needs f_xx to be positive. ~~ Minimum ke liye f_xx positive chahiye.]]'],
 ['[[Saddle point ~~ Saddle point]]',0,'[[A saddle needs a negative D, but here D is 5. ~~ Saddle ke liye D negative chahiye, yahan D 5 hai.]]']],
 '[[Compute D first, then look at the sign of f_xx. ~~ Pehle D nikaalo, phir f_xx ka sign dekho.]]','[[D = 5 and f_xx is negative, so it is a local maximum. ~~ D = 5 aur f_xx negative, isliye local maximum.]]');
mc('diff','[[Which statement always holds? ~~ Kaunsa statement hamesha sach hai?]]',[
 ['[[A differentiable function is continuous ~~ Differentiable function continuous hota hai]]',1,'[[Right. Differentiability is the stronger property. ~~ Sahi. Differentiability zyada strong property hai.]]'],
 ['[[A continuous function is differentiable ~~ Continuous function differentiable hota hai]]',0,'[[The length of (x, y) is continuous but has no partials at the origin. ~~ (x, y) ki length continuous hai par origin par partials nahi.]]'],
 ['[[Existing partials imply continuity ~~ Partials hon to continuity pakki hai]]',0,'[[Partials only look along the axes, so f can still jump off the axes. ~~ Partials sirf axes ke saath dekhte hain, axes se hatke f jump kar sakta hai.]]']],
 '[[Think about which property is strongest. ~~ Socho kaunsi property sabse strong hai.]]','[[Differentiability implies continuity, not the other way round. ~~ Differentiability se continuity milti hai, ulta nahi.]]');
group('[[Hessian ~~ Hessian]]');
num('Determinant of the Hessian','hessian',[[2,3,1],[4,5,2],[6,2,3]],(p,q,r)=>({q:`<p>[[At a point f_xx = ${p}, f_yy = ${q} and f_xy = ${r}. What is the determinant of the Hessian? ~~ Ek point par f_xx = ${p}, f_yy = ${q} aur f_xy = ${r}. Hessian ka determinant kya hai?]]</p>`,a:p*q-r*r,w:[[p*q+r*r,'[[The square of the mixed partial is subtracted, not added. ~~ Mixed partial ka square ghatta hai, judta nahi.]]']],h:'[[Use f_xx f_yy minus the square of f_xy. ~~ f_xx f_yy minus f_xy ka square use karo.]]',s:`<p>[[${p*q} - ${r*r} = ${p*q-r*r}. ~~ ${p*q} - ${r*r} = ${p*q-r*r}.]]</p>`}));
group('[[Classification ~~ Classification]]');
mcq('Classify the origin','extrema','[[For f = x squared - y squared, what is the origin? ~~ f = x ka square - y ka square ke liye origin kya hai?]]',[
 ['[[A saddle point ~~ Saddle point]]',1,'[[Right. D is -4. ~~ Sahi. D, -4 hai.]]'],
 ['[[A local minimum ~~ Local minimum]]',0,'[[Along the y-axis f goes below zero. ~~ y-axis par f zero se neeche jaata hai.]]'],
 ['[[A local maximum ~~ Local maximum]]',0,'[[Along the x-axis f goes above zero. ~~ x-axis par f zero se upar jaata hai.]]']],
 '[[Compare the two axes. ~~ Dono axes compare karo.]]',
 '[[f_xx = 2, f_yy = -2, f_xy = 0, so D = -4 and the origin is a saddle. ~~ f_xx = 2, f_yy = -2, f_xy = 0, to D = -4 aur origin saddle hai.]]');
};
