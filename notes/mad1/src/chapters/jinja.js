/* step through a small loop: values, condition, rounds */
(()=>{const i=el('input',{type:'text',value:'tea 20, shake 90, coffee 35, juice 50','aria-label':'Drinks with prices',autocomplete:'off',style:'width:100%;box-sizing:border-box;padding:9px 12px'}),pre=el('pre'),out=el('pre',{class:'out'}),m=say();let k=0,lim=60,where='filter';
  function data(){return i.value.split(',').map(x=>x.trim().match(/^(.*?)\s+(\d+)$/)).filter(Boolean).map(x=>({n:x[1],p:+x[2]}))}
  function draw(){const f=where==='filter',D=data(),L=f?D.filter(d=>d.p<lim):D;pre.textContent=f?`{% for d in drinks if d.price < ${lim} %}\n{{ loop.index }} of {{ loop.length }}: {{ d.name }}\n{% endfor %}`:`{% for d in drinks %}\n{% if d.price < ${lim} %}{{ loop.index }} of {{ loop.length }}: {{ d.name }}{% endif %}\n{% endfor %}`;k=Math.min(k,L.length);out.textContent=L.slice(0,k).map((d,j)=>f||d.p<lim?`${j+1} of ${L.length}: ${d.n}`:'').filter(Boolean).join('\n')||' ';
    m.textContent=k===0?'Before the first round.':(()=>{const d=L[k-1];return`Round ${k}: ${d.n}, price ${d.p}. ${f?'Only drinks that fit are looped, so index counts them alone.':d.p<lim?'The condition holds, it is printed.':'The condition fails, nothing is printed, but index goes on counting.'}`})()+(k===L.length?' That was the last round.':'')}
  i.addEventListener('input',()=>{k=0;draw()});body('d-jin').append(i,row(choice('Condition',[['in the for line','filter'],['inside the loop','if']],where,v=>{where=v;k=0;draw()}),slider('Price below',10,100,5,lim,v=>v,v=>{lim=v;k=0;draw()})),pre,row(btn('Next round',()=>{k++;draw()}),btn('Back to the start',()=>{k=0;draw()},'btn quiet')),out,m);draw()})();
trace('d-t3',[
{n:'Arguments',c:`# python add.py 4 5 "6 7"
import sys
total = ''
for a in sys.argv[1:]:
    total += a
print(total, len(sys.argv))`,o:[['456 7 4',1,'Strings are joined, and the program name counts too.'],['22 4',0,'Arguments are text, nothing is added up.'],['456 7 3',0,'sys.argv[0] is the program.'],['4567 5',0,'"6 7" is one argument with a space.']],s:['argv is [add.py, 4, 5, 6 7].','Joined: "4" + "5" + "6 7".','Four entries.']},
{n:'Loop with if',c:`from jinja2 import Template
t = Template("{% for x in v %}{% if x % 2 %}{{ loop.index }}{% endif %}{% endfor %}")
print(t.render(v=[4, 7, 9, 2, 1]))`,o:[['235',1,'The odd numbers stand at places 2, 3 and 5.'],['791',0,'index is printed, not the value.'],['123',0,'index counts all rounds, also those without output.'],['124',0,'loop.index starts at 1.']],s:['x % 2 is 1 for odd numbers, and 1 counts as true.','Places from 1: 7 is 2, 9 is 3, 1 is 5.']},
{n:'Filter in the head',c:`from jinja2 import Template
t = Template("{% for x in v if x > 3 %}{{ loop.index }}:{{ x }} {% endfor %}")
print(t.render(v=[1, 5, 2, 8]).strip())`,o:[['1:5 2:8',1,'Only fitting values are looped, so they are counted alone.'],['2:5 4:8',0,'That would be with an if inside the loop.'],['0:5 1:8',0,'index starts at 1.'],['1:1 2:5 3:2 4:8',0,'The condition leaves out 1 and 2.']],s:['The list for the loop is [5, 8].','index 1 and 2.']},
{n:'Set in a loop',c:`from jinja2 import Template
t = Template("{% set s = 0 %}{% for x in [2, 3] %}{% set s = s + x %}{{ s }} {% endfor %}{{ s }}")
print(t.render())`,o:[['2 3 0',1,'Each round starts again with the outer value 0, and outside nothing has changed.'],['2 5 5',0,'A set inside a loop does not live on.'],['2 5 0',0,'The second round starts at 0 too.'],['0 0 0',0,'Inside the round the new value holds.']],s:['Round 1: 0 + 2.','Round 2 sees the outer 0 again: 0 + 3.','After the loop the outer s is still 0.','To add up, use namespace() or do it in Python.']},
]);
