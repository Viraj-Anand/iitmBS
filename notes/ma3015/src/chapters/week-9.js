(()=>{
  walk('d-plan',[
    ['Question','Sawaal','State the question and the data source before touching any model.','Koi model chune bina pehle sawaal aur data source likho.'],
    ['Fit','Fit karo','Fit a reasonable starting model.','Ek theek shuruaati model fit karo.'],
    ['Diagnose','Diagnose karo','Check residuals, leverage and influence.','Residuals, leverage aur influence jaancho.'],
    ['Adjust','Theek karo','Transform or reweight if the checks fail.','Jaanch fail ho to transform ya reweight karo.'],
    ['Compare','Compare karo','Compare against an alternative model by a test or AIC/BIC.','Test ya AIC/BIC se kisi alternative model se compare karo.'],
    ['Conclude','Nateeja likho','Pick a final model with a clear, stated reason.','Saaf wajah ke saath final model chuno.']
  ]);
  pickshow('d-checklist',[['includes: question, data, models tried, diagnostics, final model, limitations',true],['includes: only the final R output, no explanation',false]],ok=>({head:['verdict'],rows:[[ok?'a strong report: a reader can follow and judge the reasoning':'a weak report: no one can tell what was tried, or why this model was chosen']],note:L('A report is judged by whether someone who never saw the data could follow the reasoning.','Report ko isse jaanchte ki jisne data kabhi nahi dekha wo bhi tark follow kar sake.')}));
})();
