const mem={
 args:'[[&#36;# counts, "&#36;@" keeps words apart. ~~ &#36;# ginti, "&#36;@" shabd alag rakhta hai.]]',
 test:'[[-eq for numbers, = for text. Spaces inside [ ]. ~~ Numbers -eq, text =. [ ] ke andar space.]]',
 loop:'[[break leaves, continue skips. ~~ break bahar, continue agla.]]',
 func:'[[echo returns data, return only a status. ~~ echo data deta hai, return sirf status.]]',
 str:'[[# trims the front, % the end; doubled is greedy. ~~ # aage se, % peeche se; do baar yaani lamba.]]',
 cron:'[[min hour day month weekday. ~~ minute ghanta din mahina hafte-ka-din.]]'};
module.exports={mem,sheet:[['Scripts',[
 ['Arguments','[[input ~~ input]]','=&#36;1 &#36;# "&#36;@" shift getopts read','args','args'],
 ['Tests','[[decide ~~ faisla]]','=[ -f f ], -eq, =, -z, case … esac','test','tests'],
 ['Loops','[[repeat ~~ dohrao]]','=for, while, until, break, continue','loop','loops'],
 ['Function','[[reuse ~~ dobara]]','=f() { local x=&#36;1; echo …; }','func','funcs']]],
 ['Data and time',[
 ['Strings','[[trim ~~ kaato]]','=&#36;{#s} &#36;{s#p} &#36;{s%p} &#36;{s/a/b} &#36;{v:-d}','str','strings'],
 ['Arrays','[[lists ~~ lists]]','=a=(x y), &#36;{a[0]}, &#36;{#a[@]}, declare -A','str','strings'],
 ['cron','[[schedule ~~ schedule]]','=*/5 * * * * /path/job.sh','cron','cron']]]],
mistakes:['[[Writing [&#36;x -eq 1] without spaces. ~~ Space ke bina [&#36;x -eq 1].]]','[[Using &gt; for numbers inside test brackets. ~~ Test bracket mein numbers ke liye &gt;.]]','[[Reading return value with &#36;( ). ~~ &#36;( ) se return value padhna.]]']};
