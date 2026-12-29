const mem={
 sed:'[[-n with p prints only what you ask. ~~ -n aur p: sirf jo maango.]]',
 sub:'[[No g: only the first match per line. ~~ g nahi to har line ka sirf pehla.]]',
 awk:'[[NR line number, NF field count, &#36;NF last field. ~~ NR line number, NF fields, &#36;NF aakhri.]]',
 prog:'[[BEGIN once, body per line, END once. ~~ BEGIN ek baar, body har line, END ek baar.]]'};
module.exports={mem,sheet:[['sed',[
 ['Address','[[which lines ~~ kaunsi lines]]','=5, 2,4, &#36;, /re/, /a/,/b/, !','sed','sed'],
 ['Commands','[[what to do ~~ kya karna]]','=p d a i c = q, -n, -i','sed','sed'],
 ['Substitute','[[replace ~~ badlo]]','=s/re/new/g, &amp;, \\1, -E','sub','subst']]],
 ['awk',[
 ['Form','[[rules ~~ niyam]]','=pattern {action}, -F, OFS','awk','awk'],
 ['Built-ins','[[variables ~~ variables]]','=NR NF FS OFS &#36;0 &#36;NF','awk','awk'],
 ['Program','[[summaries ~~ summary]]','=BEGIN{} {a[&#36;1]+=&#36;2} END{for(k in a)…}','prog','awkprog']]]],
mistakes:['[[sed -n forgotten, so matched lines print twice. ~~ -n bhoolne par match lines do baar.]]','[[Double quotes around an awk program, so the shell expands &#36;1. ~~ awk program double quote mein, to shell &#36;1 kha jaata hai.]]','[[Reading NR in END as a field count. ~~ END ke NR ko field count samajhna.]]']};
