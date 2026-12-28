/* bytes of a typed text */
(()=>{const i=el('input',{type:'text',value:'Tea ₹20 चाय',maxlength:24,'aria-label':'Your text',autocomplete:'off',style:'width:100%;box-sizing:border-box;padding:9px 12px'}),h=el('div',{class:'scroll'}),m=say(),E=new TextEncoder;
  function draw(){const c=[...i.value];h.replaceChildren(el('table',{},el('tbody',{},...[['sign',x=>x===' '?'space':x],['code point',x=>'U+'+x.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')],['bytes',x=>[...E.encode(x)].map(b=>b.toString(16).padStart(2,'0')).join(' ')]].map(([n,f])=>el('tr',{},el('th',{text:n}),...c.map(x=>el('td',{text:f(x)})))))));const b=E.encode(i.value).length;m.textContent=`${c.length} code points, ${b} bytes in UTF-8, ${4*c.length} in UTF-32.`}
  i.addEventListener('input',draw);body('d-utf').append(i,h,m);draw()})();
trace('d-t2',[
{n:'Length',c:`s = 'café'
print(len(s), len(s.encode('utf-8')))`,o:[['4 5',1,'Four characters, and é takes two bytes.'],['4 4',0,'é is not ASCII.'],['5 5',0,'len of a string counts characters.'],['4 8',0,'Only é needs two bytes.']],s:['c, a, f: one byte each.','é: two bytes. Together 5.']},
{n:'Shift letters',c:`print(chr(ord('c') + 2), chr(ord('G') + 32), ord('7') - ord('0'))`,o:[['e g 7',1,'Two further, small letter, value of the digit.'],['e G 7',0,'Adding 32 turns a capital into a small letter.'],['d g 7',0,'c, d, e: two steps.'],['e g 55',0,'48 is taken away again.']],s:['Letters stand in order: c + 2 is e.','Capital + 32 is small.','55 - 48 = 7.']},
{n:'Wrong reader',c:`b = 'é'.encode('utf-8')
print(b.decode('latin-1'), len(b.decode('latin-1')))`,o:[['Ã© 2',1,'Two bytes are read as two characters.'],['é 1',0,'The reader uses another encoding.'],['é 2',0,'Latin-1 shows each byte as its own sign.'],['UnicodeDecodeError',0,'Latin-1 knows a sign for each byte, so there is no error.']],s:['UTF-8 writes two bytes: c3 a9.','Latin-1 reads c3 as Ã and a9 as ©.']},
]);
