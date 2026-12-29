const mem={
 join:'[[Outer keeps the lonely rows, NULL fills the gap. ~~ Outer akeli rows bachata hai, khaali jagah NULL.]]',
 group:'[[WHERE cuts rows, HAVING cuts groups. ~~ WHERE rows kaat-ta hai, HAVING groups.]]',
 nested:'[[SOME needs one, ALL needs every one, EXISTS needs anything. ~~ SOME ko ek, ALL ko sab, EXISTS ko kuch bhi.]]',
 sets:'[[Set operators remove duplicates unless you write ALL. ~~ ALL na likho to duplicates hat jaate hain.]]',
 rules:'[[Constraints guard, triggers react, GRANT allows. ~~ Constraint pehra deta hai, trigger jawab deta hai, GRANT ijazat.]]'};
module.exports={mem,sheet:[['Queries',[
 ['Joins','[[combine tables ~~ tables jodo]]','=inner, left, right, full; natural, using, on','join','joins'],
 ['Grouping','[[one row per group ~~ har group ek row]]','=FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY','group','groups'],
 ['Subqueries','[[query inside query ~~ query ke andar query]]','=IN, SOME, ALL, EXISTS, WITH','nested','nested'],
 ['ALL variants','[[keep copies ~~ copies rakho]]','=m+n, min(m,n), max(m−n,0)','sets','sets']]],
 ['Rules',[
 ['Foreign key action','[[on delete ~~ delete par]]','=CASCADE, SET NULL, SET DEFAULT','rules','rules'],
 ['Views','[[saved query ~~ saved query]]','=CREATE VIEW v AS SELECT …','[[No own data unless materialised. ~~ Materialised na ho to apna data nahi.]]','sets']]]],
mistakes:['[[Using an aggregate inside WHERE. ~~ WHERE mein aggregate likhna.]]','[[Selecting a column that is neither grouped nor aggregated. ~~ Aisa column select karna jo na group mein hai na aggregate mein.]]','[[Forgetting that natural join matches every common column. ~~ Bhoolna ki natural join har common column match karta hai.]]']};
