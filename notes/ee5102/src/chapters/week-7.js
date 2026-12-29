(()=>{const box=body('d-skew'),out=el('div'),m=say(),ctl=el('div');let v='hi';
const draw=()=>{const rise=v==='hi'?6:12,fall=v==='hi'?12:6;out.replaceChildren(table([L('Edge','Edge'),L('Delay (a.u.)','Delay (a.u.)')],[[L('Rising','Rising'),rise],[L('Falling','Falling'),fall]]));
  m.textContent=v==='hi'?L('HI skew: strong pull-up, fast rise, slower fall.','HI skew: strong pull-up, tez rise, dheemi fall.'):L('LO skew: strong pull-down, fast fall, slower rise.','LO skew: strong pull-down, tez fall, dheemi rise.')};
onLang(()=>{ctl.replaceChildren(choice(L('Skew','Skew'),[[L('HI skew','HI skew'),'hi'],[L('LO skew','LO skew'),'lo']],v,x=>{v=x;draw()}));draw()});
box.append(ctl,out,m)})();
calc('d-ratio',[['kn','Pull-down strength kn','Pull-down strength kn',1,10,0.5,4],['kp','Load strength kp','Load strength kp',1,10,0.5,1]],v=>{const vol=1.8/(1+Math.sqrt(v.kp/v.kn));
  return{rows:[[['VOL (V)','VOL (V)'],f2(vol,3)]],say:[vol<0.4?'A strong enough pull-down keeps VOL safely low.':'The pull-down is too weak relative to the load; VOL is risky.',vol<0.4?'Kaafi strong pull-down se VOL safe low rehta.':'Pull-down load ke muqable kamzor hai; VOL risky hai.']}});
