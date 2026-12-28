(()=>{const b64=s=>btoa(unescape(encodeURIComponent(s))).replace(/=+$/,'').replace(/\+/g,'-').replace(/\//g,'_'),H={alg:'HS256',typ:'JWT'},P0={sub:'7',role:'guest',exp:'in 15 minutes'};let role='guest',old=false,sig='ok',drop=false;const t=el('pre',{style:'white-space:pre-wrap;overflow-wrap:anywhere'}),o=el('pre',{class:'out'}),m=say();
  function draw(){const P={sub:'7',role,exp:old?1700000000:4102444800};const s=sig==='ok'?(role==='guest'&&!old?'q3Yb9wTz-Kc0RmV1':role==='guest'?'Zk8uE2pXn_5sLf7A':'(needs the key)'):'q3Yb9wTz-Kc0RmV1';t.textContent=`${b64(JSON.stringify(H))}\n.${b64(JSON.stringify(P))}\n.${drop?'':role==='admin'?'q3Yb9wTz-Kc0RmV1':s}`;o.textContent=`everybody can read:\n${JSON.stringify(H)}\n${JSON.stringify(P)}`;
    m.textContent=drop?'401: without a signature nobody believes it.':role==='admin'?'401: the content was changed, but the signature belongs to the old one. To make a new one you need the key.':old?'401: genuine, but its time is over.':'200: signature and time are fine. The server believes that this is user 7, a guest.'}
  body('d-jwt').append(row(choice('role',[['guest','guest'],['changed to admin','admin']],role,v=>{role=v;draw()}),choice('time',[['valid','0'],['over','1']],'0',v=>{old=v==='1';draw()}),choice('signature',[['there','0'],['cut off','1']],'0',v=>{drop=v==='1';draw()})),t,o,m);draw()})();
trace('d-t9',[
{n:'Codes',c:`from flask import Flask
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
app = Flask('a'); app.config['JWT_SECRET_KEY'] = 'k' * 40; JWTManager(app)
@app.get('/open')
@jwt_required(optional=True)
def o(): return get_jwt_identity() or 'nobody'
@app.get('/shut')
@jwt_required()
def s(): return get_jwt_identity()
with app.app_context(): t = create_access_token('asha')
w = app.test_client(); h = {'Authorization': 'Bearer ' + t}
print(w.get('/open').text, w.get('/open', headers=h).text, w.get('/shut').status_code, w.get('/shut', headers={'Authorization': t}).status_code)`,o:[['nobody asha 401 401',1,'With optional both ways work, and without the word Bearer the token is not seen.'],['nobody asha 401 200',0,'The word Bearer belongs into the header.'],['401 asha 401 401',0,'optional=True also lets strangers in.'],['nobody asha 403 401',0,'Unknown visitors get 401.']],s:['open without token: nobody.','open with token: asha.','shut without token: 401.','Header without Bearer: 401.']},
{n:'Who signed?',c:`import jwt
a = jwt.encode({'n': 1}, 'A' * 32, algorithm='HS256')
b = jwt.encode({'n': 2}, 'B' * 32, algorithm='HS256')
out = []
for t in (a, b, a + 'x'):
    try: out.append(jwt.decode(t, 'A' * 32, algorithms=['HS256'])['n'])
    except jwt.InvalidTokenError: out.append('no')
print(*out, jwt.decode(b, options={'verify_signature': False})['n'])`,o:[['1 no no 2',1,'Only a fits the key. Reading works without any key.'],['1 2 no 2',0,'b was signed with another key.'],['1 no 1 2',0,'One more sign breaks the signature.'],['1 no no no',0,'Without checking, everybody can read it.']],s:['a: right key.','b: other key.','a + x: signature broken.','Not checked: 2.']},
]);
