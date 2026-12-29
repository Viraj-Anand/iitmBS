const mem={
 er:'[[Double line: everyone joins. Double box: borrows a key. ~~ Double line: sab shaamil. Double box: key udhaar.]]',
 map:'[[M:N gets a table, N:1 hides inside the many side. ~~ M:N ko apni table, N:1 many side mein chhup jaata hai.]]',
 ra:'[[σ cuts rows, π cuts columns, ÷ means has all. ~~ σ rows kaat-ta hai, π columns, ÷ yaani "sab hai".]]',
 calc:'[[Calculus says what, algebra says how. ~~ Calculus kya batata hai, algebra kaise.]]'};
module.exports={mem,sheet:[['Design',[
 ['ER symbols','[[diagram ~~ diagram]]','=rectangle, diamond, double line, double box','er','er'],
 ['Mapping','[[ER to tables ~~ ER se tables]]','=M:N new table; weak key = owner key + partial key','map','schema']]],
 ['Query languages',[
 ['Algebra','[[procedural ~~ procedural]]','=σ π ∪ − × ρ, then ∩ ⋈ ÷','ra','algebra'],
 ['Calculus','[[declarative ~~ declarative]]','=tuple or domain variables','calc','calculus']]]],
mistakes:['[[Projecting away a column and then selecting on it. ~~ Column hata kar usi par selection karna.]]','[[Giving a many to many relationship no table. ~~ Many to many ko table na dena.]]','[[Keeping duplicates in an algebra result. ~~ Algebra result mein duplicates rakhna.]]']};
