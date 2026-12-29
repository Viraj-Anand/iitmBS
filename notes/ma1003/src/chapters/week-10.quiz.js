module.exports=({group,num,mcq,multiq,mc})=>{
mc('steep','[[At a point the gradient of f is (3, -4). Which unit vector gives steepest ascent? ~~ Ek point par f ka gradient (3, -4) hai. Kaunsa unit vector steepest ascent deta hai?]]',[
 ['(0.6, -0.8)',1,'[[Right. Divide the gradient by its length 5. ~~ Sahi. Gradient ko uski length 5 se divide karo.]]'],
 ['(-0.6, 0.8)',0,'[[This is the opposite of the gradient, so it is the steepest descent direction. ~~ Ye gradient ke ulta hai, isliye steepest descent ki direction hai.]]'],
 ['(3, -4)',0,'[[This points the right way but its length is 5, so it is not a unit vector. ~~ Direction sahi hai par length 5 hai, isliye unit vector nahi.]]'],
 ['(0.8, 0.6)',0,'[[This is perpendicular to the gradient, so the rate of change along it is zero. ~~ Ye gradient ke perpendicular hai, isliye is taraf rate zero hai.]]']],
 '[[Normalise the gradient. ~~ Gradient ko normalise karo.]]','[[The length is 5, so the direction is (3/5, -4/5). ~~ Length 5 hai, isliye direction (3/5, -4/5) hai.]]');
mc('tangent','[[What is the tangent plane to z = x squared + y squared at (1, 1)? ~~ z = x ka square + y ka square ka (1, 1) par tangent plane kya hai?]]',[
 ['z = 2x + 2y - 2',1,'[[Right. f = 2 and both partials are 2 at that point. ~~ Sahi. Us point par f = 2 aur dono partials 2 hain.]]'],
 ['z = 2x + 2y',0,'[[The constant term is missing: at (1, 1) this gives 4, but f is 2 there. ~~ Constant term gayab hai: (1, 1) par ye 4 deta hai, jabki f wahan 2 hai.]]'],
 ['z = 2x + 2y + 2',0,'[[The sign of the constant is wrong, check the value at (1, 1). ~~ Constant ka sign galat hai, (1, 1) par value check karo.]]']],
 '[[Use value plus partials times the changes. ~~ Value jama partials guna changes use karo.]]','[[z = 2 + 2(x - 1) + 2(y - 1) = 2x + 2y - 2. ~~ z = 2 + 2(x - 1) + 2(y - 1) = 2x + 2y - 2.]]');
mc('critical','[[What is the critical point of f = x squared + y squared - 4x + 6y? ~~ f = x ka square + y ka square - 4x + 6y ka critical point kya hai?]]',[
 ['(2, -3)',1,'[[Right. 2x - 4 = 0 and 2y + 6 = 0. ~~ Sahi. 2x - 4 = 0 aur 2y + 6 = 0.]]'],
 ['(-2, 3)',0,'[[Both signs are flipped when solving the two equations. ~~ Dono equations solve karte waqt sign ulte ho gaye.]]'],
 ['(4, -6)',0,'[[The factor 2 from differentiating the squares was missed. ~~ Squares ko differentiate karne wala factor 2 chhoot gaya.]]']],
 '[[Set both partials to zero. ~~ Dono partials ko zero rakho.]]','[[x = 2 and y = -3. ~~ x = 2 aur y = -3.]]');
group('[[Steepest ascent ~~ Steepest ascent]]');
num('Maximum rate of increase','steep',[[5,12,13],[8,6,10],[9,12,15]],(a,b,c)=>({q:`<p>[[The gradient at a point is (${a}, ${b}). What is the maximum rate of increase of f there? ~~ Ek point par gradient (${a}, ${b}) hai. Wahan f ke badhne ka maximum rate kya hai?]]</p>`,a:c,w:[[a+b,'[[Do not add the components; take the length of the gradient. ~~ Components mat jodo; gradient ki length lo.]]']],h:'[[The maximum rate is the length of the gradient. ~~ Maximum rate gradient ki length hai.]]',s:`<p>[[The length is the square root of ${a*a} + ${b*b}, which is ${c}. ~~ Length, ${a*a} + ${b*b} ka square root hai, yaani ${c}.]]</p>`}));
group('[[Critical points ~~ Critical points]]');
multiq('Facts about critical points','critical','[[Which statements are true? ~~ Kaunse statements sach hain?]]',[['[[A local minimum inside the domain is a critical point ~~ Domain ke andar local minimum ek critical point hota hai]]',1],['[[Every critical point is a maximum or a minimum ~~ Har critical point maximum ya minimum hota hai]]',0],['[[At a differentiable critical point every directional derivative is zero ~~ Differentiable critical point par har directional derivative zero hota hai]]',1],['[[A saddle point is a critical point ~~ Saddle point ek critical point hota hai]]',1]],'[[Think of a saddle. ~~ Saddle ke baare mein socho.]]','[[A zero gradient makes every directional derivative zero, extrema are critical points, but saddles are critical points too. ~~ Zero gradient se har directional derivative zero hota hai, extrema critical points hain, par saddle bhi critical point hai.]]');
};
