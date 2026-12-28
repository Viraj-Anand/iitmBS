/* a small table with the requests its buttons send */
(()=>{let D=[[1,'buy tea'],[2,'call Mina']],n=3,log=[],prg=true,last=null;const i=el('input',{type:'text',value:'water plants','aria-label':'Text of the note',maxlength:30,autocomplete:'off',style:'min-width:min(100%,220px);flex:1'}),t=el('div'),p=el('pre',{class:'out'}),m=say();
  const post=(line,f)=>{f();log=prg?[line,'302 → GET /notes','200 list']:[line,'200 list'];last=prg?null:[line,f];draw()};
  const add=x=>()=>D.push([n++,x]);
  function draw(){t.replaceChildren(...D.map(([id,x])=>row(el('span',{style:'flex:1',text:`${id}: ${x}`}),btn('Change',()=>post(`POST /notes/${id}/edit  text=${i.value}`,()=>{const r=D.find(d=>d[0]===id);if(r)r[1]=i.value}),'btn quiet'),btn('Delete',()=>post(`POST /notes/${id}/delete`,()=>{D=D.filter(d=>d[0]!==id)}),'btn quiet'))));p.textContent=log.join('\n')||'no request yet'}
  body('d-crud').append(row(choice('After a POST',[['redirect','1'],['show the page','0']],'1',v=>{prg=v==='1';last=null;m.textContent=prg?'Reload is harmless now.':'Add a note, then press Reload.';draw()})),row(i,btn('Add',()=>{m.textContent='';post(`POST /notes/new  text=${i.value}`,add(i.value))}),btn('Reload (F5)',()=>{if(last){last[1]();log=[last[0]+'   (again!)','200 list'];m.textContent='The browser sent the POST once more.'}else{log=['GET /notes','200 list'];m.textContent='Only a GET. Nothing changed.'}draw()},'btn quiet')),t,p,m);draw()})();
trace('d-t6',[
{n:'Counting',c:`from flask import Flask, request
app = Flask('a')
total = {'n': 0}
@app.route('/n', methods=['GET', 'POST'])
def n():
    if request.method == 'POST':
        total['n'] += int(request.form.get('by', 1))
    return str(total['n'])
web = app.test_client()
web.post('/n', data={'by': '4'}); web.get('/n?by=9'); web.post('/n')
print(web.get('/n').text)`,o:[['5',1,'4 from the form, nothing from the GET, 1 by default.'],['14',0,'GET changes nothing, and by stands in args.'],['4',0,'The second POST adds the default 1.'],['41',0,'int() makes numbers.']],s:['POST by=4: 4.','GET: no change.','POST without by: 5.']},
{n:'url_for',c:`from flask import Flask, url_for
app = Flask('b')
@app.route('/user/<name>/posts')
def posts(name): return name
with app.test_request_context():
    print(url_for('posts', name='Asha', page=2))`,o:[['/user/Asha/posts?page=2',1,'name has a place in the path, page has none.'],['/user/Asha/posts/2',0,'The route has no place for page.'],['/posts?name=Asha&page=2',0,'name belongs into the path.'],['/user/<name>/posts?page=2',0,'The place is filled.']],s:['Take the route of the function posts.','Fill in name.','The rest goes behind the question mark.']},
{n:'Redirect',c:`from flask import Flask, redirect
app = Flask('c')
@app.route('/old')
def old(): return redirect('/new')
@app.route('/new')
def new(): return 'here'
web = app.test_client()
print(web.get('/old').status_code, web.get('/old', follow_redirects=True).text)`,o:[['302 here',1,'First the pointer itself, then its goal.'],['200 here',0,'Without following, you see the redirect.'],['301 here',0,'redirect uses 302 unless told otherwise.'],['302 /new',0,'When following you get the page.']],s:['redirect gives 302 with a Location header.','follow_redirects fetches /new.']},
]);
