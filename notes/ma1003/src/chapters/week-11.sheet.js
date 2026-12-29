module.exports={mem:{
hessian:'[[The Hessian holds the second partials and is symmetric when they are continuous. ~~ Hessian mein second partials hote hain aur continuous hone par wo symmetric hoti hai.]]',
extrema:'[[D positive with f_xx positive: minimum; with f_xx negative: maximum; D negative: saddle; D zero: no verdict. ~~ D positive aur f_xx positive: minimum; f_xx negative: maximum; D negative: saddle; D zero: koi faisla nahi.]]',
diff:'[[Continuous partials give differentiability, and differentiability gives continuity; neither arrow reverses. ~~ Continuous partials se differentiability, aur differentiability se continuity; ulta zaroori nahi.]]'
},
sheet:[
['Hessian',[
 ['Hessian','[[second partials ~~ second partials]]','H=\\begin{pmatrix}f_{xx}&f_{xy}\\\\f_{yx}&f_{yy}\\end{pmatrix}','hessian','hessian'],
 ['Determinant','[[used by the test ~~ test mein use hota hai]]','D=f_{xx}f_{yy}-f_{xy}^2','hessian','hessian']
]],
['Extrema',[
 ['Second derivative test','[[sign of D, then of f_xx ~~ D ka sign, phir f_xx ka]]','D,\\ f_{xx}','extrema','extrema']
]],
['Differentiability',[
 ['Implications','[[continuous partials, differentiable, continuous ~~ continuous partials, differentiable, continuous]]','C^1\\Rightarrow\\text{diff}\\Rightarrow\\text{cont}','diff','diff']
]]
],
mistakes:[
'[[Using the second derivative test at a point that is not critical. ~~ Jo point critical nahi us par second derivative test lagana.]]',
'[[Calling a point with D = 0 a saddle; the test simply says nothing. ~~ D = 0 wale point ko saddle kehna; test kuch nahi kehta.]]',
'[[Believing that existing partials imply differentiability. ~~ Ye maanna ki partials hone se differentiability mil jaati hai.]]'
]};
