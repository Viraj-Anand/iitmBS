(()=>{const S=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];let d=2;const o=el('pre',{style:'font-size:22px;line-height:1.2'}),m=say();
  const draw=()=>{const on=k=>S[d].includes(k),h=k=>on(k)?' ━━ ':'    ',v=(l,r)=>(on(l)?'┃':' ')+'  '+(on(r)?'┃':' ');
    o.textContent=[h('a'),v('f','b'),h('g'),v('e','c'),h('d')].join('\n');
    m.textContent=L(`Digit ${d} = BCD ${d.toString(2).padStart(4,'0')}. Segments on: ${S[d].split('').join(', ')}.`,`Digit ${d} = BCD ${d.toString(2).padStart(4,'0')}. Jalne wale segments: ${S[d].split('').join(', ')}.`)};
  body('d-seg').append(slider('digit',0,9,1,d,v=>String(v),v=>{d=v;draw()}),o,m);onLang(draw)})();
