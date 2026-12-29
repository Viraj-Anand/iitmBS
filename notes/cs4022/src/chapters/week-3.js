(()=>{const BOX=body('d-mmap');let base=0x20000000,size=256;
  const hx=n=>'0x'+n.toString(16).toUpperCase();
  const cell=(n,v)=>el('div',{class:'cell'},el('small',{text:n}),el('b',{text:v}));
  const grid=el('div'),msg=say();
  const draw=()=>{const last=base+size-1;grid.replaceChildren(cell(L('base address','base address'),hx(base)),cell(L('size (bytes)','size (bytes)'),String(size)),cell(L('last address','aakhri address'),hx(last)));
    msg.textContent=L(`The device occupies every address from ${hx(base)} to ${hx(last)}. The last address is base + size minus 1.`,`Device ${hx(base)} se ${hx(last)} tak har address par baitha hai. Aakhri address base + size minus 1 hai.`)};
  const sl=slider(L('Size (bytes)','Size (bytes)'),64,1024,64,size,v=>String(v),v=>{size=v;draw()});
  const bsel=choice('base',[['0x20000000',0x20000000],['0x30001000',0x30001000],['0x40002000',0x40002000]],base,v=>{base=v;draw()});
  BOX.append(row(bsel),row(sl),grid,msg);draw();onLang(draw);
})();
sorter('d-state',['Running','Ready','Sleeping/waiting','Zombie'],[
 ['A timer interrupt takes the CPU away from a process that still has work to do.','',1,'It still wants the CPU, so it only loses its turn: running to ready.'],
 ['A process calls a blocking read and there is no data yet.','',2,'It cannot proceed until the data arrives, so it sleeps.'],
 ['The scheduler picks a ready process and gives it the CPU.','',0,'That process is now running.'],
 ['A process finishes and calls exit, but its parent has not called wait yet.','',3,'It is done but still has an entry for its parent to collect: a zombie.'],
 ['The data a sleeping process was waiting for finally arrives.','',1,'It is unblocked and can run again, but must still wait its turn: ready.'],
 ['A process is created and placed on the queue for the first time.','',1,'It has not run yet, so it starts out ready.']
]);
