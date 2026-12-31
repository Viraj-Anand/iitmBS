(()=>{const D=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],F={minute:['0','30','*/15','*'],hour:['*','0','9','18','*/6'],day_of_week:['*','1','5','0,6'],day_of_month:['*','1','15']};const v={minute:'0',hour:'9',day_of_week:'1',day_of_month:'*'},ok=(f,n,z=0)=>f==='*'||f.split(',').some(x=>x.startsWith('*/')?(n-z)%+x.slice(2)===0:+x===n);const c=el('pre'),o=el('pre',{class:'out'}),m=say();
  function draw(){const a=Object.entries(v).filter(([k,x])=>k==='minute'||x!=='*').map(([k,x])=>`${k}=${/^\d+$/.test(x)?x:`'${x}'`}`);c.textContent=`crontab(${a.join(', ')})`;const t=new Date(Date.UTC(2026,2,4,10,7)),L=[];let n=0;while(L.length<6&&n<60*24*400){t.setUTCMinutes(t.getUTCMinutes()+1);n++;if(ok(v.minute,t.getUTCMinutes())&&ok(v.hour,t.getUTCHours())&&ok(v.day_of_week,t.getUTCDay())&&ok(v.day_of_month,t.getUTCDate(),1))L.push(`${D[t.getUTCDay()]} ${String(t.getUTCDate()).padStart(2)}.${String(t.getUTCMonth()+1).padStart(2,'0')}.  ${String(t.getUTCHours()).padStart(2,'0')}:${String(t.getUTCMinutes()).padStart(2,'0')}`)}o.textContent='now: Wed 4.03. 10:07\n\n'+L.join('\n');m.textContent=v.minute==='*'?'A star for the minute: each minute of the chosen hours. Mostly a mistake.':v.day_of_week!=='*'&&v.day_of_month!=='*'?'Both days must fit at the same time, so this is rare.':'All fields must fit at the same moment.'}
  body('d-cron').append(row(...Object.entries(F).map(([k,A])=>{const x=el('select',{on:{change:()=>{v[k]=x.value;draw()}}},...A.map(t=>el('option',{value:t,text:t})));x.value=v[k];return el('label',{},k+' ',x)})),c,o,m);draw()})();
trace('d-t10',[
{n:'Eager',c:`from celery import Celery, chain, group
c = Celery('a', broker='memory://', backend='cache+memory://'); c.conf.task_always_eager = True
@c.task
def dbl(x): return 2 * x
@c.task
def sub(a, b): return a - b
print(chain(sub.s(10, 4), dbl.s(), sub.s(5)).delay().get(), group(dbl.s(i) for i in (3, 1)).delay().get())`,o:[['7 [6, 2]',1,'The result is put in front of the given arguments, and a group keeps the order.'],['-7 [6, 2]',0,'12 is the first argument: 12 - 5.'],['7 [2, 6]',0,'The order of the group stays.'],['7 8',0,'A group gives a list.']],s:['sub(10, 4) = 6.','dbl(6) = 12.','sub(12, 5) = 7.','Group: 6 and 2.']},
{n:'A failure',c:`from celery import Celery
c = Celery('b', broker='memory://', backend='cache+memory://'); c.conf.task_always_eager = True
@c.task
def div(a, b): return a / b
r = div.delay(1, 0)
s = div.delay(9, 3)
print(r.state, r.successful(), type(r.result).__name__, s.state, s.result)`,o:[['FAILURE False ZeroDivisionError SUCCESS 3.0',1,'The error is kept as the result, the caller does not crash.'],['ZeroDivisionError',0,'delay does not raise it, only get() does.'],['PENDING False NoneType SUCCESS 3.0',0,'It has run and failed.'],['FAILURE False ZeroDivisionError SUCCESS 3',0,'A division with / gives a float.']],s:['The task raises an error.','The state becomes FAILURE, the result is the exception.','r.get() would raise it here.']},
]);
