(()=>{const onesComplementSum=words=>{let sum=0;words.forEach(w=>{sum+=w;if(sum>0xFFFF)sum=(sum&0xFFFF)+1});return sum&0xFFFF};
  const WORDS=[0x1234,0x5678,0x9ABC];const BOX=body('d-checksum');let k=1,out=el('div'),m=say();
  const draw=()=>{const used=WORDS.slice(0,k),sum=onesComplementSum(used),cs=(~sum)&0xFFFF;
    out.replaceChildren(...used.map((w,i)=>el('div',{class:'cell'},el('small',{text:'word '+(i+1)}),el('b',{text:'0x'+w.toString(16).toUpperCase()}))),
      el('div',{class:'cell'},el('small',{text:L('sum (with carry wraparound)','sum (carry wraparound ke saath)')}),el('b',{text:'0x'+sum.toString(16).toUpperCase()})),
      el('div',{class:'cell'},el('small',{text:L('checksum (complement of sum)','checksum (sum ka complement)')}),el('b',{text:'0x'+cs.toString(16).toUpperCase()})));
    m.textContent=L('If the receiver adds the same words plus this checksum, the result should come out as all 1-bits (0xFFFF).','Agar receiver yahi words aur ye checksum jode, to result sab 1-bits (0xFFFF) aana chahiye.')};
  BOX.append(row(btn(L('Use 2 words','2 words lo'),()=>{k=2;draw()},'btn quiet'),btn(L('Use 3 words','3 words lo'),()=>{k=3;draw()},'btn quiet')),out,m);draw();onLang(draw);
})();
