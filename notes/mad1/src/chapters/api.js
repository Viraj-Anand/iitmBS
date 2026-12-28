/* parameter placement -> request that fits */
(()=>{let wh='path',ty='integer',me='get',rq=true;const a=el('pre'),b=el('pre',{class:'out'}),m=say();
  function draw(){const v=ty==='integer'?'7':'blue',R=wh==='path'||rq;a.textContent=`paths:\n  /cups${wh==='path'?'/{key}':''}:\n    ${me}:\n      parameters:\n        - name: key\n          in: ${wh}\n          required: ${R}\n          schema: {type: ${ty}}`;const u='https://example.org/api/cups'+(wh==='path'?'/'+v:wh==='query'?'?key='+v:'');b.textContent=`curl${me==='get'?'':' -X '+me.toUpperCase()}${wh==='header'?` -H "key: ${v}"`:''} "${u}"`;m.textContent=wh==='path'?'A path parameter is always required: without it the address is another one.':R?'Without this parameter the server should answer 400.':'This parameter may be left out.'}
  body('d-open').append(row(choice('in',[['path','path'],['query','query'],['header','header']],wh,v=>{wh=v;draw()}),choice('type',[['integer','integer'],['string','string']],ty,v=>{ty=v;draw()}),choice('method',[['get','get'],['delete','delete']],me,v=>{me=v;draw()}),choice('required',[['true','1'],['false','0']],'1',v=>{rq=v==='1';draw()})),a,b,m);draw()})();
trace('d-t9',[
{n:'Codes',c:`from flask import Flask
from flask_restful import Api, Resource
app = Flask('a'); api = Api(app)
class Num(Resource):
    def get(self, n): return {'n': n + 1}
    def post(self, n): return n, 201
api.add_resource(Num, '/n/<int:n>')
web = app.test_client()
r = web.get('/n/4')
print(r.get_json()['n'], web.post('/n/4').status_code, web.delete('/n/4').status_code, web.get('/n/x').status_code)`,o:[['5 201 405 404',1,'delete is missing in the class, and x is no number.'],['5 201 404 404',0,'The address exists, only the method is missing.'],['41 201 405 404',0,'n is an int.'],['5 200 405 404',0,'The pair sets 201.']],s:['int: 4 + 1.','post returns 201.','No delete: 405.','x does not fit int: 404.']},
{n:'State',c:`from flask import Flask, request
from flask_restful import Api, Resource
app = Flask('b'); api = Api(app)
box = []
class Box(Resource):
    def get(self): return box
    def post(self):
        box.append(request.get_json()['x']); return len(box), 201
    def delete(self):
        box.clear(); return '', 204
api.add_resource(Box, '/box')
web = app.test_client()
web.post('/box', json={'x': 3}); web.post('/box', json={'x': '3'})
a = web.get('/box').get_json(); web.delete('/box')
print(a, web.get('/box').get_json(), repr(web.delete('/box').text))`,o:[["[3, '3'] [] ''",1,'Types survive JSON, then the list is empty, and 204 has no body.'],["[3, 3] [] ''",0,'JSON keeps number and text apart.'],["['3', '3'] [] ''",0,'The number stays a number.'],["[3, '3'] None ''",0,'An empty list is a list.']],s:['Number 3 and text "3" are stored as sent.','After the delete the list is empty.','204: no content.']},
]);
