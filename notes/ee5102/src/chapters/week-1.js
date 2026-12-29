calc('d-vtc',[['vin','Vin (V)','Vin (V)',0,1.8,0.05,0.9]],v=>{const VIL=0.7,VIH=1.0,VOH=1.8,VOL=0;let vout,region;
  if(v.vin<=VIL){vout=VOH;region=['Logic high region, near VOH.','Logic high region, VOH ke paas.']}
  else if(v.vin>=VIH){vout=VOL;region=['Logic low region, near VOL.','Logic low region, VOL ke paas.']}
  else{const frac=(v.vin-VIL)/(VIH-VIL);vout=VOH-(VOH-VOL)*frac;region=['Transition region: both transistors conduct.','Transition region: dono transistor chalu.']}
  return{rows:[[['Vout (V)','Vout (V)'],f2(vout,2)]],say:region}});
calc('d-nm',[['voh','VOH (V)','VOH (V)',1.2,1.8,0.05,1.8],['vih','VIH (V)','VIH (V)',0.8,1.3,0.05,1.0],['vil','VIL (V)','VIL (V)',0.4,0.9,0.05,0.7],['vol','VOL (V)','VOL (V)',0,0.3,0.05,0]],v=>{const nmh=v.voh-v.vih,nml=v.vil-v.vol,ok=nmh>0&&nml>0;
  return{rows:[[['NMH (V)','NMH (V)'],f2(nmh,2)],[['NML (V)','NML (V)'],f2(nml,2)]],say:ok?['Both margins positive: safe from noise.','Dono margin positive: noise se safe.']:['A margin went negative: noise could flip the gate.','Ek margin negative: noise se gate flip ho sakta.']}});
