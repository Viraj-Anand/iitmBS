const mem={
 comb:'[[&amp;&amp; on success, || on failure, ; always. ~~ &amp;&amp; safal par, || fail par, ; hamesha.]]',
 redir:'[[2&gt;&amp;1 copies where 1 points now. ~~ 2&gt;&amp;1 wahan jodta hai jahan 1 abhi hai.]]',
 pipe:'[[Pipe carries stdout only. ~~ Pipe sirf stdout le jaata hai.]]',
 filter:'[[sort before uniq. ~~ uniq se pehle sort.]]',
 pkg:'[[update reads lists, upgrade installs. ~~ update list padhta, upgrade install karta.]]'};
module.exports={mem,sheet:[['Joining and streams',[
 ['Lists','[[chain ~~ chain]]','=a; b   a &amp;&amp; b   a || b','comb','combine'],
 ['Redirect','[[streams ~~ streams]]','=&gt; &gt;&gt; 2&gt; 2&gt;&amp;1 &lt; &lt;&lt;','redir','redirect'],
 ['Pipe','[[join ~~ jodo]]','=a | b, tee, xargs','pipe','pipes']]],
 ['Tools',[
 ['Filters','[[text ~~ text]]','=sort -n -r -k, uniq -c, cut -d -f, tr, wc -l','filter','filters'],
 ['apt','[[packages ~~ packages]]','=update, upgrade, install, remove, purge; dpkg -i','pkg','packages']]]],
mistakes:['[[Using uniq on unsorted data. ~~ Bina sort kiye uniq.]]','[[Reading and writing the same file: sort f &gt; f empties it. ~~ Usi file se padhna-likhna: sort f &gt; f file khaali kar deta hai.]]','[[Expecting errors to pass through a pipe. ~~ Pipe se errors jaane ki umeed.]]']};
