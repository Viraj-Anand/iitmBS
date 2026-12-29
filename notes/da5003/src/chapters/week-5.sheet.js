const mem={
 laplacian:'[[Degree minus weights; rows sum to 0. ~~ Degree minus weights; row jod 0.]]',
 eigen:'[[Zero eigenvalues count components. ~~ Zero eigenvalues = components.]]',
 cuts:'[[Balance the cut by size or volume. ~~ Cut ko size ya volume se santulit karo.]]'};
module.exports={mem,sheet:[['Spectral',[
 ['Laplacian','[[graph matrix ~~ graph matrix]]','L=D-W','laplacian','laplacian'],
 ['Quadratic form','[[smoothness ~~ smoothness]]','\\sum_{edges}w_{ij}(x_i-x_j)^2','laplacian','laplacian'],
 ['Spectrum','[[components ~~ components]]','0=\\lambda_1\\le\\lambda_2','eigen','eigen'],
 ['Ratio cut','[[balance ~~ santulan]]','cut(1/|S|+1/|\\bar S|)','cuts','cuts']]]],
mistakes:['[[Writing W minus D. ~~ W minus D likhna.]]','[[Using the largest eigenvectors of L. ~~ L ke sabse bade eigenvectors lena.]]','[[Counting each edge twice in the quadratic form. ~~ Quadratic form mein edge do baar ginna.]]']};
