/* visible parts of a request with and without TLS */
(()=>{let s=false;const h=el('div',{class:'scroll'}),m=say(),R=[['who you are','10.0.0.7',1],['which server','203.0.113.9',1],['name of the site','shop.example.org',1],['path','/login',0],['form data','user=asha&pw=tea4two',0],['cookie','session=eyJ1Ijo...',0],['answer','the whole page',0],['size and time','1.2 KB, 14:03',1]];
  function draw(){h.replaceChildren(el('table',{},el('tbody',{},...R.map(([a,b,v])=>el('tr',{},el('th',{text:a}),el('td',{text:!s||v?b:'●●●●●●●●'}))))));m.textContent=s?'With https the listener still knows with which site you talk, when and how much. Not which page, and not what.':'With http everything lies open, also the password. And the listener could change the page.'}
  body('d-eaves').append(row(choice('Protocol',[['http','0'],['https','1']],'0',v=>{s=v==='1';draw()})),h,m);draw()})();
trace('d-t13',[
{n:'Which lines?',c:`import logging, sys
logging.disable(logging.NOTSET)
lg = logging.getLogger('t1'); lg.propagate = False
lg.setLevel(logging.WARNING)
h = logging.StreamHandler(sys.stdout); h.setFormatter(logging.Formatter('%(message)s'))
lg.addHandler(h)
for f, t in [(lg.info, 'a'), (lg.error, 'b'), (lg.debug, 'c'), (lg.warning, 'd')]: f(t)
lg.removeHandler(h)`,o:[['b d',1,'From WARNING upwards: error and warning, in the order of the calls.'],['a b d',0,'INFO lies below WARNING.'],['d b',0,'The order of the calls counts, not the level.'],['b',0,'WARNING itself is written too.']],s:['info: too low.','error: written.','debug: too low.','warning: just high enough.']},
{n:'Two gates',c:`import logging, sys
logging.disable(logging.NOTSET)
lg = logging.getLogger('t2'); lg.propagate = False
lg.setLevel(logging.INFO)
h = logging.StreamHandler(sys.stdout); h.setLevel(logging.ERROR)
h.setFormatter(logging.Formatter('%(levelname)s')); lg.addHandler(h)
lg.info('x'); lg.warning('y'); lg.critical('z')
lg.removeHandler(h)`,o:[['CRITICAL',1,'The line must pass logger and handler.'],['INFO WARNING CRITICAL',0,'The handler lets only ERROR and above through.'],['WARNING CRITICAL',0,'WARNING lies below ERROR.'],['ERROR',0,'Nobody wrote an error.']],s:['Logger: INFO and above pass.','Handler: ERROR and above pass.','Only z passes both.']},
]);
