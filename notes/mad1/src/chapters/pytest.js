/* event list for fixture scopes */
(()=>{let sc='function',k=0;const o=el('pre',{class:'out'}),m=say(),C=el('pre');
  function ev(){const E=[],T=[['test_a.py','test_1'],['test_a.py','test_2'],['test_b.py','test_3']];let cart=null;const up=w=>{cart=['tea'];E.push([`set up cart          (${w})`,"cart = ['tea']"])},dn=()=>{E.push(['tidy up cart',''])};T.forEach(([f,t],i)=>{if(sc==='function')up('for this test');else if(sc==='module'&&(i===0||T[i-1][0]!==f))up('once for '+f);else if(sc==='session'&&i===0)up('once for all');cart.push('cup');E.push([`  ${f}::${t}   appends 'cup'`,`${cart.length===2?'assert len(cart) == 2   passed':`assert len(cart) == 2   FAILED, there are ${cart.length}`}`]);const last=i===T.length-1;if(sc==='function'||sc==='module'&&(last||T[i+1][0]!==f)||sc==='session'&&last)dn()});return E}
  function draw(){const E=ev();k=Math.min(k,E.length);C.textContent=`@pytest.fixture(scope='${sc}')\ndef cart():\n    c = ['tea']\n    yield c\n    c.clear()`;o.textContent=E.slice(0,k).map(([a,b])=>a+(b?'\n        '+b:'')).join('\n')||'nothing has run yet';m.textContent=k<E.length?'':sc==='function'?'Each test had its own cart: all pass.':sc==='module'?'The two tests of test_a.py share a cart. The second one finds the cup of the first.':'All three share one cart, and it fills up.'}
  body('d-fix').append(row(choice('scope',[['function','function'],['module','module'],['session','session']],sc,v=>{sc=v;k=0;draw()})),C,row(btn('Next step',()=>{k++;draw()}),btn('All',()=>{k=99;draw()}),btn('Back to the start',()=>{k=0;draw()},'btn quiet')),o,m);draw()})();
trace('d-t14',[
{n:'Shared list',c:`# pytest -q test_s.py
import pytest
@pytest.fixture(scope='module')
def box(): return []
def test_a(box): box.append(1); assert len(box) == 1
def test_b(box): box.append(2); assert len(box) == 1
def test_c(box): assert box == [1, 2]`,o:[['1 failed, 2 passed',1,'All share one list: test_b finds two entries, test_c exactly these.'],['3 passed',0,'With scope module the list is not new.'],['2 failed, 1 passed',0,'test_c finds [1, 2]: a failed test has changed the list too.'],['1 failed, 1 passed',0,'All three are run.']],s:['a: [1], passed.','b: [1, 2], length 2, failed.','c: [1, 2], passed.']},
{n:'Marks',c:`# pytest -q -k "sum or big" test_k.py
import pytest
def test_sum(): assert 1 + 1 == 2
@pytest.mark.parametrize('x', [1, 5, 9])
def test_big(x): assert x > 3
def test_other(): assert False
def big_help(): assert False`,o:[['1 failed, 3 passed, 1 deselected',1,'x = 1 fails, test_other is not chosen, big_help is no test.'],['1 failed, 3 passed',0,'pytest also reports the one it left out.'],['2 failed, 3 passed',0,'test_other does not fit -k.'],['1 failed, 3 passed, 2 deselected',0,'big_help is not even collected.']],s:['Collected: sum, big three times, other.','-k leaves out other.','1 > 3 is false.']},
{n:'Error in a fixture',c:`# pytest -q test_e.py
import pytest
@pytest.fixture
def db(): raise RuntimeError('no database')
def test_x(db): assert True
def test_y(): assert 'a' in 'tea'
def test_z(): assert int('3a') == 3`,o:[['1 failed, 1 passed, 1 error',1,'x never starts, z raises an error of its own.'],['2 failed, 1 passed',0,'A broken fixture is an error, not a failure.'],['1 passed, 2 errors',0,'An exception inside a test counts as failed.'],['3 passed',0,'Two things go wrong.']],s:['db fails before test_x: error.','y is fine.','z: ValueError in the test, failed.']},
]);
