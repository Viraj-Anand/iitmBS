/* browser and server side of a signed session */
(()=>{let ck=null,forged=false,log=[];const p=el('pre'),o=el('pre',{class:'out'}),m=say(),sg=u=>u==='asha'?'Fq8k':'Zt3m';
  function draw(){p.textContent='cookie in the browser: '+(ck?`session={"user":"${ck}"}.${forged?'Fq8k':sg(ck)}`:'none');o.textContent=log.slice(-6).join('\n')||'no request yet'}
  const get=u=>{const s=ck?` + Cookie`:'';if(!ck)return[`GET ${u}${s}`,'401 who are you?','No cookie, no name.'];if(forged){ck=null;forged=false;return[`GET ${u}${s}`,'401 signature is wrong','The content was changed, but the signature needs the secret key. Flask throws the session away.']}if(u==='/admin'&&ck!=='admin')return[`GET ${u}${s}`,'403 not for asha','The server knows who you are, and says no.'];return[`GET ${u}${s}`,`200 hello ${ck}`,'The browser sent the cookie by itself, and the signature fits.']};
  const go=u=>{const[a,b,c]=get(u);log.push(a+'  →  '+b);m.textContent=c;draw()};
  body('d-sess').append(row(btn('Log in as asha',()=>{ck='asha';forged=false;log.push('POST /login  →  302 + Set-Cookie');m.textContent='The password was sent once. From now on the cookie speaks for you.';draw()}),btn('/me',()=>go('/me')),btn('/admin',()=>go('/admin')),btn('Change cookie to admin',()=>{if(!ck){m.textContent='There is no cookie to change.';return}ck='admin';forged=true;m.textContent='The cookie is only text in your browser, you may write into it. Now ask for a page.';draw()},'btn quiet'),btn('Log out',()=>{ck=null;forged=false;log.push('POST /logout  →  302, cookie deleted');m.textContent='Without the cookie you are a stranger again.';draw()},'btn quiet')),p,o,m);draw()})();
trace('d-t12',[
{n:'Global and session',c:`from flask import Flask, session
app = Flask('a'); app.secret_key = 'k'
g = []
@app.route('/x')
def x():
    g.append(1); session['n'] = session.get('n', 0) + 1
    return f"{len(g)}{session['n']}"
a, b = app.test_client(), app.test_client()
print(a.get('/x').text, b.get('/x').text, a.get('/x').text)`,o:[['11 21 32',1,'The list counts all requests, the session those of one browser.'],['11 22 33',0,'Each browser has its own session.'],['11 11 22',0,'The list is shared.'],['11 21 31',0,'It is the second request of a.']],s:['a: list 1, session 1.','b: list 2, its own session 1.','a: list 3, session 2.']},
{n:'Forget',c:`from flask import Flask, session
app = Flask('b'); app.secret_key = 'k'
@app.route('/in/<u>')
def i(u): session['u'] = u; return 'ok'
@app.route('/out')
def o(): session.pop('u', None); return 'ok'
@app.route('/who')
def w(): return session.get('u', 'nobody')
a, b = app.test_client(), app.test_client()
a.get('/in/Asha'); b.get('/in/Ravi'); a.get('/out')
print(a.get('/who').text, b.get('/who').text)`,o:[['nobody Ravi',1,'Only the session of a was emptied.'],['nobody nobody',0,'b has its own cookie.'],['Asha Ravi',0,'a has logged out.'],['Ravi Ravi',0,'Sessions are not shared.']],s:['Two browsers, two cookies.','/out changes only the one that asks.']},
]);
