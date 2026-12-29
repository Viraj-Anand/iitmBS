const mem={
 levels:'[[Physical is how, logical is what, view is who sees what. ~~ Physical yaani kaise, logical yaani kya, view yaani kise kya dikhe.]]',
 ddl:'[[DDL builds the cupboard, DML moves things in it. ~~ DDL almari banata hai, DML usme saaman rakhta-nikalta hai.]]'};
module.exports={mem,sheet:[['Basics',[
 ['Three levels','[[abstraction ~~ abstraction]]','=Physical, logical, view','levels','levels'],
 ['Data independence','[[change one level ~~ ek level badlo]]','=Physical (easier), logical (harder)','[[The levels above stay unchanged. ~~ Upar ke levels waise hi rehte hain.]]','levels'],
 ['Schema, instance','[[design, content ~~ design, content]]','=columns vs current rows','[[Schema changes rarely. ~~ Schema kam badalta hai.]]','levels'],
 ['DDL, DML','[[two kinds of SQL ~~ SQL ke do type]]','=CREATE ALTER DROP vs SELECT INSERT UPDATE DELETE','ddl','languages']]]],
mistakes:['[[Swapping physical and logical data independence. ~~ Physical aur logical data independence ulta kar dena.]]','[[Calling an insert a change of schema. ~~ Insert ko schema badalna kehna.]]']};
