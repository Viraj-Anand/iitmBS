const mem={
 regex:'[[Regex * repeats; glob * is any text. ~~ Regex * dohraata hai; glob * koi bhi text.]]',
 ere:'[[-E gives + ? | ( ) { } without backslashes. ~~ -E mein + ? | ( ) { } bina backslash.]]',
 find:'[[Quote the -name pattern. ~~ -name ka pattern quote karo.]]',
 vi:'[[Esc first, then : commands. ~~ Pehle Esc, phir : wali command.]]',
 script:'[[source keeps variables; ./ does not. ~~ source variables rakhta hai; ./ nahi.]]'};
module.exports={mem,sheet:[['Patterns',[
 ['Anchors and sets','[[basic ~~ basic]]','=. ^ &#36; [a-z] [^0-9] *','regex','regex'],
 ['Extended','[[grep -E ~~ grep -E]]','=+ ? {n,m} a|b (ab) \\1','ere','ere'],
 ['grep options','[[control ~~ control]]','=-i -v -c -n -o -w -r -l','regex','regex'],
 ['find','[[files ~~ files]]','=-name -type -size -mtime -exec','find','find']]],
 ['Editors and scripts',[
 ['vi','[[modes ~~ modes]]','=i, Esc, :wq, :q!, dd, yy, p, /x','vi','editors'],
 ['Script','[[run ~~ chalao]]','=#!/bin/bash, chmod +x, ./f, source f','script','script']]]],
mistakes:['[[Forgetting ^ and &#36; when the whole line must match. ~~ Poori line match karni ho to ^ aur &#36; bhoolna.]]','[[Using + or {n} without -E. ~~ -E ke bina + ya {n}.]]','[[Unquoted *.sh in find. ~~ find mein bina quote *.sh.]]']};
