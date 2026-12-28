/* match an address against a small routing table */
(()=>{const R=[['/',['GET'],/^\/$/,()=>'home()'],['/notes',['GET','POST'],/^\/notes$/,()=>'notes()'],['/notes/<int:id>',['GET','DELETE'],/^\/notes\/(\d+)$/,m=>`note(id=${+m[1]})`],['/user/<name>',['GET'],/^\/user\/([^/]+)$/,m=>`user(name='${decodeURIComponent(m[1])}')`],['/files/<path:p>',['GET'],/^\/files\/(.+)$/,m=>`files(p='${m[1]}')`]];let M='GET';
  const i=el('input',{type:'text',value:'/notes/7?full=1','aria-label':'Address',spellcheck:'false',autocomplete:'off',style:'width:100%;box-sizing:border-box;padding:9px 12px;font-family:"Plex Mono",monospace'}),h=el('div',{class:'scroll'}),m=say();
  function draw(){const[p,q]=i.value.trim().split('?'),k=R.findIndex(r=>r[2].test(p)),r=R[k],ok=r&&r[1].includes(M);h.replaceChildren(el('table',{},el('thead',{},el('tr',{},el('th',{text:'route'}),el('th',{text:'methods'}))),el('tbody',{},...R.map((x,j)=>el('tr',j===k?{style:'background:var(--pane);font-weight:600'}:{},el('td',{},el('code',{text:x[0]})),el('td',{text:x[1].join(', ')}))))));
    let args='';try{args=q?` request.args holds ${[...new URLSearchParams(q)].map(([a,b])=>`${a} = '${b}'`).join(', ')}.`:''}catch(e){}
    m.textContent=!r?'404: no route fits this path.':!ok?`405: the path fits, but this route does not take ${M}.`:`200: Flask calls ${r[3](p.match(r[2]))}.${args}`}
  i.addEventListener('input',draw);body('d-route').append(row(choice('Method',['GET','POST','DELETE'].map(x=>[x,x]),M,v=>{M=v;draw()})),i,h,m);draw()})();
trace('d-t5',[
{n:'Text or number',c:`from flask import Flask, request
app = Flask('a')
@app.route('/add/<int:a>/<b>')
def add(a, b):
    return b * a + request.args.get('c', '0')
print(app.test_client().get('/add/3/2?c=5').text)`,o:[['2225',1,'b is the text "2", three times, then the text "5" is joined.'],['11',0,'b and c are text, only a is a number.'],['65',0,'"2" * 3 is "222".'],['2220',0,'c is given, so the default is not used.']],s:['a = 3 (int), b = "2" (text).','"2" * 3 = "222".','"222" + "5".']},
{n:'State',c:`from flask import Flask
app = Flask('b')
seen = []
@app.route('/see/<x>')
def see(x):
    seen.append(x)
    return str(len(seen))
web = app.test_client()
web.get('/see/a'); web.get('/see/b'); web.get('/look/c')
print(web.get('/see/a').text)`,o:[['3',1,'The list lives as long as the server, and /look finds no route.'],['1',0,'The list is not made anew for each request.'],['4',0,'/look/c is a 404, the function is not called.'],['2',0,'The same value is added again.']],s:['a, b are added.','/look/c: 404.','a again: three entries.']},
{n:'Codes',c:`from flask import Flask
app = Flask('c')
@app.route('/x', methods=['POST'])
def x(): return 'ok', 201
web = app.test_client()
print(web.post('/x').status_code, web.get('/x').status_code, web.get('/x/').status_code)`,o:[['201 405 404',1,'Own code, wrong method, and another path.'],['200 405 404',0,'The pair sets 201.'],['201 404 404',0,'The path /x exists, only not for GET.'],['201 405 405',0,'/x/ with a slash is another path.']],s:['POST: the function returns 201.','GET on /x: 405.','/x/ was never defined: 404.']},
]);
