module.exports={mem:{
vectors:'[[Vectors add component by component; length is the square root of the sum of squares. ~~ Vectors component by component jodte hain; length squares ke jod ka square root hai.]]',
matrices:'[[AB needs columns of A to match rows of B; AB is usually not BA. ~~ AB ke liye A ke columns, B ke rows se match hone chahiye; AB aksar BA nahi hota.]]',
systems:'[[A linear system has no solution, one solution, or infinitely many: nothing else. ~~ Linear system ke paas koi solution nahi, ek solution, ya anant: aur kuch nahi.]]',
det:'[[2x2: ad minus bc. Nonzero determinant means invertible. ~~ 2x2: ad minus bc. Nonzero determinant matlab invertible.]]'
},
sheet:[
['Vectors and matrices',[
 ['Vector length','[[distance from origin ~~ origin se doori]]','\\|v\\|=\\sqrt{\\sum v_i^2}','vectors','vectors'],
 ['Matrix product','[[cols of A = rows of B ~~ A ke cols = B ke rows]]','=(AB)_{ij}=\\text{row}_i(A)\\cdot\\text{col}_j(B)','matrices','matrices']
]],
['Systems and determinants',[
 ['Solutions','[[none, one, or infinite ~~ koi nahi, ek, ya anant]]','=Ax=b','systems','systems'],
 ['2x2 determinant','[[ad minus bc ~~ ad minus bc]]','ad-bc','det','det'],
 ['Invertible','[[nonzero determinant ~~ nonzero determinant]]','=\\det(A)\\ne0','det','det']
]]
],
mistakes:[
'[[Multiplying matrices in the wrong order, forgetting AB is usually not BA. ~~ Matrices ko galat order mein guna karna, ye bhool kar ki AB aksar BA nahi hota.]]',
'[[Thinking a system of two different-looking equations always has exactly one solution. ~~ Ye sochna ki do alag dikhne wale equations ka system hamesha theek ek solution deta hai.]]',
'[[Making a sign error in cofactor expansion by forgetting the alternating plus and minus. ~~ Alternating plus-minus bhool kar cofactor expansion mein sign ki galti karna.]]'
]};
