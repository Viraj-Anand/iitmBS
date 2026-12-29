(()=>{
  const d={apple:40,banana:20,cherry:90};let key='apple';const pic=el('div'),m=say();
  function draw(){const has=key in d;
    pic.replaceChildren(el('pre',{text:`d = {"apple": 40, "banana": 20, "cherry": 90}\nd.get("${key}", -1)`}),
      el('p',{text:L(`d.get("${key}", -1) returns ${has?d[key]:-1}.`,`d.get("${key}", -1) ka jawab ${has?d[key]:-1} hai.`)}));
    m.textContent=has?L('The key was found, so the default was never used.','Key mil gayi, isliye default use hi nahi hua.'):L('The key is missing, so get() returns the default instead of raising an error.','Key nahi mili, isliye get() error ki jagah default deta hai.')}
  body('d-dict').append(choice(L('key','key'),[['apple','apple'],['banana','banana'],['cherry','cherry'],['mango','mango']],key,v=>{key=v;draw()}),pic,m);onLang(draw)
})();
