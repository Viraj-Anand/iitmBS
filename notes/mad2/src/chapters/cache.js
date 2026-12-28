(()=>{let rule='max-age=60',t=0,ver=1,cp=null,log=[];const o=el('pre',{class:'out'}),s=el('pre'),m=say();
  function draw(){s.textContent=`second ${t}    on the server: version ${ver}    in the browser: ${cp?`version ${cp.v}, ${t-cp.t} s old`:'nothing'}`;o.textContent=log.slice(-6).join('\n')||'nothing asked yet'}
  function ask(){const age=cp?t-cp.t:0,fresh=cp&&rule==='max-age=60'&&age<60;if(fresh){log.push(`${t} s   from the browser, version ${cp.v}, no request${cp.v<ver?'   (old!)':''}`);m.textContent=cp.v<ver?'The copy is still allowed, although the server has a newer one. That is the price.':'Free of charge.'}else if(cp&&rule!=='no-store'){if(cp.v===ver){cp.t=t;log.push(`${t} s   asked with ETag "v${cp.v}"   →  304, no body`);m.textContent='One round trip, but nothing had to be sent.'}else{cp={v:ver,t};log.push(`${t} s   asked with an old ETag   →  200, version ${ver}`);m.textContent='The server had something new.'}}else{log.push(`${t} s   →  200, version ${ver}`);cp=rule==='no-store'?null:{v:ver,t};m.textContent=rule==='no-store'?'Everything is sent each time, nothing is kept.':'The first time, everything must come.'}draw()}
  body('d-cache').append(row(choice('Rule',[['max-age=60','max-age=60'],['no-cache','no-cache'],['no-store','no-store']],rule,v=>{rule=v;cp=null;log=[];m.textContent='';draw()})),row(btn('Ask for the file',ask),btn('Wait 25 s',()=>{t+=25;m.textContent='';draw()},'btn quiet'),btn('Change it on the server',()=>{ver++;m.textContent='The browser does not know that yet.';draw()},'btn quiet')),s,o,m);draw()})();
trace('d-t11',[
{n:'cached',c:`from flask import Flask, request
from flask_caching import Cache
app = Flask('a'); app.config['CACHE_TYPE'] = 'SimpleCache'; cache = Cache(app)
n = [0]
@app.route('/n')
@cache.cached(timeout=50)
def f():
    n[0] += 1
    return f"{n[0]}{request.args.get('x', '-')}"
w = app.test_client()
print(w.get('/n?x=a').text, w.get('/n?x=b').text, w.get('/n').text, n[0])`,o:[['1a 1a 1a 1',1,'The key is the path only, so all get the first answer.'],['1a 2b 3- 3',0,'The query is not part of the key.'],['1a 1b 1- 1',0,'The whole answer is stored, not only the number.'],['1a 2b 2b 2',0,'Not even the second call runs.']],s:['First call: runs and is stored under /n.','The others find the key /n.','The function ran once.']},
{n:'memoize',c:`from flask import Flask
from flask_caching import Cache
app = Flask('b'); app.config['CACHE_TYPE'] = 'SimpleCache'; cache = Cache(app)
c = []
@cache.memoize(50)
def g(a, b=1):
    c.append(a); return a * b
with app.app_context():
    r = [g(2), g(2, 1), g(3), g(2, 5), g(3)]
print(r, len(c))`,o:[['[2, 2, 3, 10, 3] 3',1,'g(2) and g(2, 1) are the same call, and g(3) comes from the cache the second time.'],['[2, 2, 3, 10, 3] 4',0,'The default is taken into account: g(2) is g(2, 1).'],['[2, 2, 3, 10, 3] 5',0,'Equal calls run only once.'],['[2, 2, 2, 2, 2] 1',0,'memoize looks at the arguments.']],s:['(2,1): runs. Again (2,1): stored.','(3,1): runs. (2,5): runs.','(3,1): stored. Three runs.']},
]);
