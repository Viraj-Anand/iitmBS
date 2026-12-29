const mem={
 limits:"[[Small n, large d: use X transpose X. ~~ n chhota, d bada: X transpose X lo.]]",
 feat:"[[Curved here, flat there. ~~ Yahan muda, wahan seedha.]]",
 kern:"[[Kernel is the dot product after mapping. ~~ Kernel, map ke baad ka dot product.]]",
 valid:"[[Symmetric and positive semidefinite. ~~ Symmetric aur positive semidefinite.]]",
 kpca:"[[Centre K, then eigenvectors. ~~ K centre karo, phir eigenvectors.]]"};
module.exports={mem,sheet:[["Kernels",[
 ["Dual PCA","n<d","w=X\\beta/\\sqrt\\mu","limits","limits"],
 ["Feature count","[[degree p ~~ degree p]]","\\binom{d+p}{p}","feat","feature"],
 ["Polynomial","degree p","(x^Ty+1)^p","kern","kernel"],
 ["Gaussian","width σ","e^{-\\|x-y\\|^2/2\\sigma^2}","kern","kernel"],
 ["Mercer","[[all point sets ~~ saare point set]]","K\\succeq0,\\;K=K^T","valid","valid"],
 ["Centering","kernel PCA","(I-\\tfrac1n11^T)K(I-\\tfrac1n11^T)","kpca","kpca"]]]],
mistakes:["[[Skipping the centering of K. ~~ K ka centering chhodna.]]","[[Calling a difference of kernels a kernel. ~~ Kernels ke antar ko kernel maanna.]]","[[Forgetting the +1 in the polynomial kernel. ~~ Polynomial kernel mein +1 bhoolna.]]"]};
