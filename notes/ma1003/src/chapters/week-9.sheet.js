module.exports={mem:{
partial:'[[A partial derivative in x treats every other variable as a constant. ~~ x wala partial derivative baaki har variable ko constant maanta hai.]]',
directional:'[[D_u f = gradient of f dotted with u, where u must be a unit vector. ~~ D_u f = f ka gradient dot u, jahan u unit vector hona chahiye.]]',
limits:'[[A limit must agree along every path; two paths with different values mean it does not exist. ~~ Limit har path par same hona chahiye; do paths par alag values matlab limit exist nahi karta.]]'
},
sheet:[
['Partial derivatives',[
 ['Partial in x','[[hold other variables fixed ~~ baaki variables fix rakho]]','=\\partial f/\\partial x','partial','partial']
]],
['Directional derivative',[
 ['Gradient','[[vector of all partials ~~ sabhi partials ka vector]]','\\nabla f=(f_x,f_y)','directional','directional'],
 ['Directional derivative','[[gradient dotted with a unit direction ~~ gradient ka unit direction se dot]]','D_uf=\\nabla f\\cdot u','directional','directional']
]],
['Limits and continuity',[
 ['Continuity','[[limit equals the value ~~ limit value ke barabar]]','\\lim f=f(a,b)','limits','limits']
]]
],
mistakes:[
'[[Forgetting to hold the other variable fixed in a partial derivative. ~~ Partial derivative mein doosra variable fix rakhna bhool jaana.]]',
'[[Using a direction that is not a unit vector without normalising it. ~~ Unit vector na hone par bhi direction ko normalise kiye bina use karna.]]'
]};
