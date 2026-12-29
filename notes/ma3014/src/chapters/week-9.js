(()=>{
  calc('d-ascent',[['start theta0',-3,5,0.5,-2],['learning rate alpha',0.01,0.6,0.01,0.1]],([t0,a])=>{const grad=t=>-2*(t-3);const rows=[];let t=t0;for(let i=0;i<6;i++){rows.push([i,neg(t,3)]);t=t+a*grad(t)}
    return{head:['step','theta_n (target: 3)'],rows,note:L('A small alpha moves slowly toward 3; too large an alpha can overshoot past it.','Chhota alpha dheere 3 ki taraf jaata; bahut bada alpha 3 se aage overshoot kar sakta.')}});
  pickshow('d-steps',[['small alpha = 0.02',0.02],['good alpha = 0.15',0.15],['too large alpha = 0.55',0.55]],a=>{const grad=t=>-2*(t-3);const rows=[];let t=-2;for(let i=0;i<6;i++){rows.push([i,neg(t,2)]);t=t+a*grad(t)}
    return{head:['step','theta_n'],rows,note:L(a<0.05?'Too slow: many steps still needed to get close to 3.':a>0.4?'Too large: watch it swing past 3 and maybe diverge.':'A good balance: steady progress toward 3.',a<0.05?'Bahut dheera: 3 ke kareeb aane ko abhi bhi kayi steps.':a>0.4?'Bahut bada: 3 ke paar jhoolte dekho, shayad diverge.':'Accha santulan: 3 ki taraf steady pragati.')}});
})();
