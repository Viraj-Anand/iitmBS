(()=>{const a=[10,20,30,40,50,60];let k=2;const box=el('div',{class:'vars'}),m=say();
  const draw=()=>{box.replaceChildren(...a.map((v,i)=>el('div',{class:i===k?'new':''},el('small',{text:'arr['+i+'] @ '+(2000+4*i)}),el('b',{text:v}))));
    m.textContent=L(`p = arr + ${k} holds address ${2000+4*k}. *(arr + ${k}) = arr[${k}] = ${k}[arr] = ${a[k]}.`,`p = arr + ${k} mein address ${2000+4*k}. *(arr + ${k}) = arr[${k}] = ${k}[arr] = ${a[k]}.`)};
  body('d-walk').append(slider('offset',0,5,1,k,v=>String(v),v=>{k=v;draw()}),box,m);onLang(draw)})();
(()=>{const s='code',st=[[0,{i:0,'s[i]':'c'},'Start at index 0.','Index 0 se shuru.']];
  for(let i=0;i<=s.length;i++){const c=i<s.length?s[i]:'\\0';st.push([1,{i,'s[i]':c},i<s.length?'Not the null character: keep going.':'The null character: the loop stops. The length is '+i+'.',i<s.length?'Null nahi: aage badho.':'Null character: loop ruka. Length '+i+'.']);if(i<s.length)st.push([2,{i:i+1,'s[i]':c},'Move to the next character.','Agle character par.'])}
  tracer('d-str',[['strlen',['char s[] = "code";  int i = 0;','while (s[i] != \'\\0\')','    i++;'],st]])})();
