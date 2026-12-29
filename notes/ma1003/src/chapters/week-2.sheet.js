module.exports={mem:{
cramer:'[[x_i = det(A with column i replaced by b) divided by det(A). ~~ x_i = det(A jisme column i, b se badla gaya) ka det(A) se bhaag.]]',
elim:'[[Three moves only: swap, scale by nonzero, add a multiple of one row to another. ~~ Sirf teen moves: swap, nonzero se scale, ek row ka multiple doosri mein jodo.]]',
inverse:'[[A is invertible iff det(A) is nonzero. 2x2 shortcut: swap diagonal, negate off-diagonal, divide by det. ~~ A invertible hai agar det(A) nonzero ho. 2x2 shortcut: diagonal swap, off-diagonal negative, det se bhaag.]]'
},
sheet:[
['Cramer and elimination',[
 ['Cramer rule','[[ratio of determinants ~~ determinants ka ratio]]','x_i=\\det(A_i)/\\det(A)','cramer','cramer'],
 ['Row operations','[[swap, scale, add ~~ swap, scale, add]]','=three moves only','elim','elim']
]],
['Inverses',[
 ['Invertible','[[nonzero determinant ~~ nonzero determinant]]','=\\det(A)\\ne0','inverse','inverse'],
 ['2x2 inverse','[[swap and negate, divide by det ~~ swap-negate, det se bhaago]]','=\\frac1{\\det A}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}','inverse','inverse']
]]
],
mistakes:[
'[[Using a row operation that is not one of the three allowed moves, such as multiplying a row by zero. ~~ Teen allowed moves ke alawa kuch use karna, jaise row ko zero se guna karna.]]',
'[[Forgetting to divide by the determinant when using the 2x2 inverse shortcut. ~~ 2x2 inverse shortcut mein determinant se bhaag dena bhool jaana.]]'
]};
