const mem={
 var:'[[export copies down to children, never up. ~~ export neeche child tak, upar kabhi nahi.]]',
 quote:'[[Single: literal. Double: expands. ~~ Single: jaisa likha. Double: expand.]]',
 special:'[[? status, &#36; my PID, ! last background PID. ~~ ? status, &#36; mera PID, ! background PID.]]',
 proc:'[[( ) is a subshell, { } is this shell. ~~ ( ) subshell, { } yahi shell.]]',
 sig:'[[TERM asks, KILL forces. ~~ TERM poochta hai, KILL zabardasti.]]'};
module.exports={mem,sheet:[['Variables',[
 ['Set','[[store ~~ rakho]]','=name=value, export name, unset name','var','vars'],
 ['Substitute','[[use ~~ lagao]]','=&#36;(cmd), &#36;((expr)), &#36;{name}','quote','quotes'],
 ['Special','[[status ~~ status]]','=&#36;? &#36;&#36; &#36;! &#36;0','special','special']]],
 ['Processes',[
 ['List','[[see ~~ dekho]]','=ps -ef, top, pstree','proc','process'],
 ['Jobs','[[control ~~ control]]','=cmd &amp;, Ctrl+Z, bg, fg, jobs','sig','jobs'],
 ['Signals','[[stop ~~ roko]]','=kill PID, kill -9 PID, trap','sig','jobs']]]],
mistakes:['[[Spaces around = in an assignment. ~~ Assignment mein = ke aas-paas space.]]','[[Expecting a child or subshell to change the parent. ~~ Child se parent badalne ki umeed.]]','[[Using kill -9 first. ~~ Seedha kill -9 chalana.]]']};
