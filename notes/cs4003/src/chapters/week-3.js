(()=>{let c=3,d=2;const o=el('p',{class:'lab'}),m=say();
  const draw=()=>{const tf=c/20,idf=Math.log10(10/d);o.textContent='TF = '+c+'/20 = '+tf.toFixed(3)+'   IDF = log10(10/'+d+') = '+idf.toFixed(3);m.textContent='TF-IDF = '+(tf*idf).toFixed(3)+(d===10?L('  (in every document, so worthless)','  (har document mein, bekaar)'):'')};
  body('d-tfidf').append(slider(L('count','ginti'),0,10,1,c,v=>v,v=>{c=v;draw()}),slider(L('documents','documents'),1,10,1,d,v=>v,v=>{d=v;draw()}),o,m);onLang(draw)})();
