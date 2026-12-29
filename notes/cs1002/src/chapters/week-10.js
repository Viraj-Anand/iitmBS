(()=>{
  let v='5';const pic=el('div'),m=say();
  function draw(){let out,branch;
    if(v.trim()===''){out='EOFError-like: nothing typed';branch='empty'}
    else if(/^-?\d+$/.test(v.trim())){out='x = '+v.trim();branch='ok'}
    else{out='ValueError';branch='bad'}
    pic.replaceChildren(el('pre',{text:`try:\n    x = int("${v}")\nexcept ValueError:\n    print("not a number")`}),
      el('p',{text:branch==='ok'?L(`No error: x becomes ${v.trim()}.`,`Koi error nahi: x ${v.trim()} ban jaata hai.`):L('The except block runs and prints "not a number".','Except block chalta hai aur "not a number" print karta hai.')}));
    m.textContent=branch==='ok'?L('int() succeeded, so the try block finished without raising anything.','int() safal raha, isliye try block bina kisi error ke khatam ho gaya.'):L('int() could not read this as a whole number, so it raised ValueError, caught by except.','int() ise poora number nahi padh paaya, isliye ValueError aayi, jise except ne pakad liya.')}
  body('d-exc').append(el('div',{class:'dctl'},el('label',{text:L('Typed text: ','Likha gaya text: ')},el('input',{type:'text',value:v,on:{input:e=>{v=e.target.value;draw()}}}))),pic,m);onLang(draw)
})();
