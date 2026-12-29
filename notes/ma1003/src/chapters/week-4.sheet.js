module.exports={mem:{
basis:'[[A basis is independent and spans the space; it is never unique. ~~ Basis independent hota hai aur space ko span karta hai; ye kabhi unique nahi hota.]]',
dim:'[[Dimension is the size of any basis, the same for every basis of a space. ~~ Dimension kisi bhi basis ka size hai, space ke har basis ke liye wahi.]]',
rank:'[[Rank is the number of pivots after Gaussian elimination, at most min(rows, columns). ~~ Rank Gaussian elimination ke baad pivots ki ginti hai, zyada se zyada min(rows, columns).]]'
},
sheet:[
['Basis and dimension',[
 ['Basis','[[independent and spans ~~ independent aur span karta hai]]','=minimal spanning set','basis','basis'],
 ['Dimension','[[size of a basis ~~ basis ka size]]','=\\dim(V)','dim','dim']
]],
['Rank',[
 ['Rank','[[pivots after elimination ~~ elimination ke baad pivots]]','\\le\\min(m,n)','rank','rank']
]]
],
mistakes:[
'[[Thinking a basis must be the standard one, forgetting any independent spanning set works. ~~ Ye sochna ki basis hamesha standard hi hona chahiye, bhool kar ki koi bhi independent spanning set chalta hai.]]',
'[[Counting a dependent vector as adding a new dimension. ~~ Dependent vector ko nayi dimension jodte hue gin lena.]]'
]};
