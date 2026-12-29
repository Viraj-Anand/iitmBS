module.exports={mem:{
matrep:'[[The j-th column of the matrix of T is T applied to the j-th basis vector, written in the output basis. ~~ T ke matrix ka j-wan column, j-wan basis vector par T lagaane se milta hai, output basis mein likha hua.]]',
imgker:'[[Image = span of the columns, dimension = rank; kernel = solutions of Ax = 0, dimension = nullity. ~~ Image = columns ka span, dimension = rank; kernel = Ax = 0 ke solutions, dimension = nullity.]]'
},
sheet:[
['Matrix of a map',[
 ['Matrix of T','[[columns are images of basis vectors ~~ columns basis vectors ke images hain]]','=[T(b_1)\\ \\cdots\\ T(b_n)]','matrep','matrep']
]],
['Image and kernel',[
 ['Image','[[span of the columns ~~ columns ka span]]','=\\operatorname{span}(\\text{cols})','imgker','imgker'],
 ['Kernel','[[solutions of Ax=0 ~~ Ax=0 ke solutions]]','=\\{v:Av=0\\}','imgker','imgker']
]]
],
mistakes:[
'[[Writing the images of basis vectors as rows instead of columns. ~~ Basis vectors ke images ko columns ki jagah rows mein likh dena.]]',
'[[Forgetting that the matrix of T depends on which basis was chosen. ~~ Bhool jaana ki T ka matrix is baat par depend karta hai ki kaunsa basis chuna gaya.]]'
]};
