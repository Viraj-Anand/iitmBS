/* move books between two authors; shows key, list, backref */
(()=>{const A=['Asha','Ravi'],B=['Rain','Salt','Wind'];let own=[0,0,1];const p=el('pre',{class:'out'}),t=el('div',{class:'scroll'}),m=say();
  const list=i=>'['+B.filter((_,j)=>own[j]===i).join(', ')+']';
  function draw(){t.replaceChildren(el('table',{},el('thead',{},el('tr',{},...['id','title','author_id'].map(x=>el('th',{text:x})))),el('tbody',{},...B.map((b,j)=>el('tr',{},el('td',{text:j+1}),el('td',{text:b}),el('td',{text:own[j]===null?'NULL':own[j]+1}))))));p.textContent=A.map((a,i)=>`${a.toLowerCase()}.books  →  ${list(i)}`).join('\n')+'\n'+B.map((b,j)=>`${b.toLowerCase()}.author  →  ${own[j]===null?'None':A[own[j]]}`).join('\n')}
  const go=(j,i)=>{const o=own[j];if(o===i){m.textContent='No change.';return}own[j]=i;m.textContent=i===null?`${A[o].toLowerCase()}.books.remove(${B[j].toLowerCase()}) sets the key to NULL. The book stays.`:`${A[i].toLowerCase()}.books.append(${B[j].toLowerCase()}) and ${B[j].toLowerCase()}.author = ${A[i].toLowerCase()} do the same: one key changes, both sides follow.`;draw()};
  body('d-ref').append(...B.map((b,j)=>row(el('span',{style:'min-width:60px',text:b}),btn('to Asha',()=>go(j,0),'btn quiet'),btn('to Ravi',()=>go(j,1),'btn quiet'),btn('to nobody',()=>go(j,null),'btn quiet'))),t,p,m);draw()})();
trace('d-t8',[
{n:'Move',c:`from flask import Flask
from flask_sqlalchemy import SQLAlchemy
app = Flask('a'); app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
db = SQLAlchemy(app)
class Box(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    items = db.relationship('Item', backref='box')
class Item(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    box_id = db.Column(db.Integer, db.ForeignKey('box.id'))
with app.app_context():
    db.create_all()
    x, y = Box(), Box()
    x.items = [Item(), Item(), Item()]
    db.session.add_all([x, y]); db.session.commit()
    x.items[0].box = y
    db.session.commit()
    print(len(x.items), len(y.items), Item.query.count())`,o:[['2 1 3',1,'The item is moved, not copied.'],['3 1 4',0,'One key changes, no new item appears.'],['3 1 3',0,'An item has only one box.'],['2 1 2',0,'Nothing is deleted.']],s:['Three items in x.','item.box = y changes box_id.','2 left in x, 1 in y.']},
{n:'Shared',c:`from flask import Flask
from flask_sqlalchemy import SQLAlchemy
app = Flask('b'); app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
db = SQLAlchemy(app)
link = db.Table('link', db.Column('a', db.ForeignKey('post.id')), db.Column('b', db.ForeignKey('tag.id')))
class Post(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    tags = db.relationship('Tag', secondary=link, backref='posts')
class Tag(db.Model):
    id = db.Column(db.Integer, primary_key=True)
with app.app_context():
    db.create_all()
    t, u = Tag(), Tag()
    db.session.add_all([Post(tags=[t, u]), Post(tags=[t]), Post()]); db.session.commit()
    db.session.delete(Post.query.first()); db.session.commit()
    print(len(t.posts), len(u.posts), Tag.query.count())`,o:[['1 0 2',1,'The links of the deleted post go, the tags stay.'],['1 0 1',0,'A tag without posts stays.'],['2 1 2',0,'The first post is gone.'],['1 1 2',0,'u was only on the first post.']],s:['t: posts 1 and 2. u: post 1.','Post 1 is deleted with its link rows.','t has one post left, u none, both tags exist.']},
]);
