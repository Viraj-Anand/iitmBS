/* session as a cart, database as the store */
(()=>{let db=['black'],cart=[],n=0;const N=['green','white','mint','ginger','red','herb'],a=el('pre'),b=el('pre',{class:'out'}),m=say();
  function draw(){a.textContent='session (memory)\n'+(cart.map(x=>`  ${x[0]==='+'?'add':'delete'} ${x[1]}`).join('\n')||'  empty');b.textContent='database (disk)\n'+(db.map(x=>'  '+x).join('\n')||'  empty')}
  body('d-sess').append(row(btn('add(Tea)',()=>{const t=N[n++%N.length]+(n>N.length?' '+Math.ceil(n/N.length):'');cart.push(['+',t]);m.textContent=`${t} is in the session. The database does not know it yet.`;draw()}),btn('delete(first)',()=>{const t=db.find(x=>!cart.some(c=>c[1]===x));if(!t){m.textContent='Nothing to delete.';return}cart.push(['-',t]);m.textContent=`${t} is marked, but still in the database.`;draw()}),btn('commit()',()=>{cart.forEach(([s,t])=>{if(s==='+')db.push(t);else db=db.filter(x=>x!==t)});m.textContent=cart.length?'All changes are final now, together.':'There was nothing to do.';cart=[];draw()}),btn('rollback()',()=>{m.textContent=cart.length?'All open changes are thrown away.':'There was nothing to throw away.';cart=[];draw()},'btn quiet'),btn('Crash!',()=>{m.textContent=cart.length?'The memory is gone, and with it the open changes. The database is as after the last commit.':'Nothing was open, nothing is lost.';cart=[];draw()},'btn quiet')),a,b,m);m.textContent='Try a crash before and after a commit.';draw()})();
trace('d-t7',[
{n:'Rollback',c:`from flask import Flask
from flask_sqlalchemy import SQLAlchemy
app = Flask('a'); app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
db = SQLAlchemy(app)
class T(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    n = db.Column(db.Integer)
with app.app_context():
    db.create_all()
    db.session.add(T(n=1)); db.session.commit()
    db.session.add(T(n=2)); T.query.first().n = 9
    db.session.rollback()
    print(T.query.count(), T.query.first().n)`,o:[['1 1',1,'Both open changes are thrown away.'],['2 9',0,'Nothing after the commit is final.'],['1 9',0,'The changed value is undone too.'],['2 1',0,'The second row was never final.']],s:['Commit: one row with 1.','Open: new row 2, and 1 becomes 9.','rollback undoes both.']},
{n:'filter',c:`from flask import Flask
from flask_sqlalchemy import SQLAlchemy
app = Flask('b'); app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
db = SQLAlchemy(app)
class T(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    s = db.Column(db.String(5))
    n = db.Column(db.Integer)
with app.app_context():
    db.create_all()
    db.session.add_all([T(s='a', n=5), T(s='b', n=8), T(s='a', n=9), T(s='a', n=2)])
    q = T.query.filter_by(s='a').filter(T.n > 3).order_by(T.n.desc())
    print([t.n for t in q], q.first().id)`,o:[['[9, 5] 3',1,'Both conditions hold, the largest comes first, and 9 is the third row.'],['[5, 9] 1',0,'desc turns the order round.'],['[9, 8, 5] 3',0,'8 has the letter b.'],['[9, 5, 2] 3',0,'2 is not above 3.']],s:['s is a: 5, 9, 2.','n above 3: 5, 9.','Falling: 9, 5. The row with 9 was added third.','The query itself sends the open rows first (autoflush).']},
]);
