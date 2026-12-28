/* test a pattern against lines, whole or part */
(()=>{const st='width:100%;box-sizing:border-box;padding:9px 12px;font-family:"Plex Mono",monospace',i=el('input',{type:'text',value:'[A-Z]{2}\\d{3,4}','aria-label':'Pattern',spellcheck:'false',autocomplete:'off',style:st}),t=el('textarea',{rows:5,'aria-label':'Lines to test',spellcheck:'false',style:st}),h=el('div',{class:'scroll'}),m=say();t.value='KA123\nka123\nKA12345\nMH4567\n x KA999';let whole=true;
  function draw(){let R;try{R=new RegExp(whole?`^(?:${i.value})$`:i.value)}catch(e){m.textContent='This pattern is not complete yet.';return}const L=t.value.split('\n').slice(0,12);h.replaceChildren(el('table',{},el('tbody',{},...L.map(x=>{const k=x.slice(0,200).match(R);return el('tr',{},el('td',{style:'width:9em',text:k?(whole?'fits':`finds "${k[0]}"`):'no'}),el('td',{},el('code',{text:x||' '})))}))));m.textContent=whole?'Whole line, as with pattern in HTML and re.fullmatch.':'A part is enough, as with re.search.'}
  i.addEventListener('input',draw);t.addEventListener('input',draw);body('d-re').append(i,t,row(choice('Compare',[['whole line','1'],['a part','0']],'1',v=>{whole=v==='1';draw()}),btn('Pin code',()=>{i.value='[1-9]\\d{5}';t.value='411001\n011001\n4110011\n560 034';draw()},'btn quiet'),btn('Time',()=>{i.value='([01]\\d|2[0-3]):[0-5]\\d';t.value='09:30\n9:30\n23:59\n24:00';draw()},'btn quiet')),h,m);draw()})();
trace('d-t11',[
{n:'Whole or part',c:`import re
p = r'[a-z]+\\d'
s = ['ab1', 'ab12', 'B7x3', '9']
print([bool(re.fullmatch(p, x)) for x in s].count(True), [bool(re.search(p, x)) for x in s].count(True))`,o:[['1 3',1,'Only ab1 fits completely, parts are found in three.'],['2 3',0,'ab12 has a digit too many for the whole.'],['1 2',0,'In B7x3 the part x3 fits.'],['3 3',0,'fullmatch wants the whole text.']],s:['Letters, then exactly one digit.','fullmatch: ab1.','search: ab1, ab1 in ab12, x3 in B7x3.']},
{n:'Order of checks',c:`def check(v):
    if not v.strip(): return 'empty'
    if not v.isdigit(): return 'no number'
    if int(v) > 10: return 'too large'
    return 'ok'
print(*[check(v) for v in ['  ', '-3', '007', '11']], sep=', ')`,o:[['empty, no number, ok, too large',1,'The minus sign is no digit, and 007 is 7.'],['empty, ok, ok, too large',0,'isdigit is false for "-3".'],['no number, no number, ok, too large',0,'The first check catches the spaces.'],['empty, no number, no number, too large',0,'Zeros are digits.']],s:['Two spaces: nothing left after strip.','-: no digit.','int("007") is 7.']},
]);
