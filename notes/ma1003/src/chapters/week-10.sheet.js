module.exports={mem:{
steep:'[[Steepest ascent is along the unit gradient, at rate equal to the length of the gradient; descent is the opposite direction. ~~ Steepest ascent unit gradient ki taraf hai, rate gradient ki length; descent ulti direction hai.]]',
tangent:'[[Tangent plane: value plus f_x times change in x plus f_y times change in y. ~~ Tangent plane: value jama f_x guna x ka change jama f_y guna y ka change.]]',
critical:'[[Critical point: gradient zero or undefined; it can be a maximum, minimum or saddle. ~~ Critical point: gradient zero ya undefined; wo maximum, minimum ya saddle ho sakta hai.]]'
},
sheet:[
['Steepest ascent',[
 ['Ascent direction','[[unit gradient ~~ unit gradient]]','u=\\nabla f/\\|\\nabla f\\|','steep','steep'],
 ['Maximum rate','[[length of gradient ~~ gradient ki length]]','\\|\\nabla f\\|','steep','steep']
]],
['Tangents',[
 ['Tangent plane','[[linear approximation ~~ linear approximation]]','z=f+f_x\\Delta x+f_y\\Delta y','tangent','tangent'],
 ['Level curve tangent','[[gradient is normal ~~ gradient normal hota hai]]','f_x\\Delta x+f_y\\Delta y=0','tangent','tangent']
]],
['Critical points',[
 ['Condition','[[all partials vanish ~~ sabhi partials zero]]','\\nabla f=0','critical','critical']
]]
],
mistakes:[
'[[Giving the gradient itself when a unit direction is asked. ~~ Unit direction maangne par seedha gradient de dena.]]',
'[[Leaving out the value f(a, b) in the tangent plane. ~~ Tangent plane mein f(a, b) value chhod dena.]]',
'[[Assuming every critical point is a maximum or minimum. ~~ Har critical point ko maximum ya minimum maan lena.]]'
]};
