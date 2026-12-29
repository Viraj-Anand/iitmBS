(()=>{const box=body('d-mult'),out=el('div'),m=say(),ctl=el('div');const A=0b1101;let B=0b0110;
const draw=()=>{const bits=[0,1,2,3].map(k=>(B>>k)&1);const rows=bits.map((b,k)=>[k,b,(b?A.toString(2).padStart(4,'0'):'0000')+'0'.repeat(k)]);
  out.replaceChildren(table([L('Multiplier bit position','Multiplier bit position'),L('Bit value','Bit value'),L('Partial product row (shifted)','Partial product row (shifted)')],rows),el('p',{text:L(`A=${A.toString(2)}, B=${B.toString(2)}, product=${(A*B).toString(2)} (binary) = ${A*B} (decimal)`,`A=${A.toString(2)}, B=${B.toString(2)}, product=${(A*B).toString(2)} (binary) = ${A*B} (decimal)`)}));
  m.textContent=L('Each row is A shifted left by its bit position, kept only if that bit is 1.','Har row A hai, apni bit position se left shift kiya, tabhi rakha jab wo bit 1 ho.')};
onLang(()=>{ctl.replaceChildren(btn(L('Change B','B badlo'),()=>{B=(B+3)%16||5;draw()}));draw()});
box.append(ctl,out,m)})();
calc('d-csa',[['rows','Partial product rows','Partial product rows',2,8,1,4]],v=>{const stages=Math.max(0,Math.ceil(Math.log(v.rows)/Math.log(1.5)));
  return{rows:[[['Rows to reduce','Rows to reduce'],v.rows],[['Carry-save reduction stages before the final adder','Carry-save reduction stages before the final adder'],stages]],say:['Carry-save keeps sum and carry separate until the very last stage.','Carry-save sum aur carry ko aakhri stage tak alag rakhta.']}});
