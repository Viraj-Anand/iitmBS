tracer('d-boot',[['core 0 (boot core)',
 ['_entry: set up stack','start(): set up machine-mode regs','start(): delegate traps to supervisor mode','start(): call main()','main(): boot core clears BSS, inits console','main(): boot core inits page table, scheduler','main(): starts the first process, init','scheduler(): runs processes forever'],
 [[0,{core:0,mode:'machine'},'Core 0 wakes up and builds its own stack in _entry.'],
  [1,{core:0,mode:'machine'},'Still in machine mode: timer and a few registers are set up.'],
  [2,{core:0,mode:'machine\u2192supervisor (soon)'},'Interrupts and exceptions are handed to supervisor mode, where the kernel proper runs.'],
  [3,{core:0,mode:'supervisor'},'A return-from-trap style instruction drops the core into main(), in supervisor mode.'],
  [4,{core:0,mode:'supervisor',done:'console'},'Only the boot core clears the BSS segment and starts the console driver, so this happens once, not once per core.'],
  [5,{core:0,mode:'supervisor',done:'paging on'},'The boot core builds the kernel page table and turns paging on.'],
  [6,{core:0,mode:'supervisor',done:'init running'},'The very first user process, init, is created and placed on the ready queue.'],
  [7,{core:0,mode:'supervisor'},'The scheduler loop now runs forever, picking a ready process each time.']]],
 ['core 1 (another core)',
 ['_entry: set up stack','start(): set up machine-mode regs','start(): delegate traps to supervisor mode','start(): call main()','main(): wait for the boot core to finish','main(): join the scheduler loop'],
 [[0,{core:1,mode:'machine'},'Core 1 also wakes up and builds its own stack; it never shares core 0\u2019s stack.'],
  [1,{core:1,mode:'machine'},'Same machine-mode setup as core 0.'],
  [2,{core:1,mode:'machine\u2192supervisor (soon)'},'Same delegation of traps.'],
  [3,{core:1,mode:'supervisor'},'Core 1 also reaches main(), but it must not repeat the one-time setup.'],
  [4,{core:1,mode:'supervisor',done:'waiting'},'main() checks which core this is, and a non-boot core skips BSS clearing and console setup.'],
  [5,{core:1,mode:'supervisor',done:'scheduling'},'Core 1 joins the same scheduler loop as core 0, looking for ready processes.']]]]);
(()=>{const BOX=body('d-pt'),O=14,W=6;let va=8291;
  const vpn=v=>v>>>O,off=v=>v&(1<<O)-1,pa=v=>((vpn(v)+3)<<O)|off(v);
  const row=(n,v)=>el('div',{class:'cell'},el('small',{text:n}),el('b',{text:v}));
  const draw=()=>{BOX.replaceChildren(row('virtual address','0x'+va.toString(16)),row('page number (VPN)',vpn(va)+'  = 0x'+vpn(va).toString(16)),row('offset','0x'+off(va).toString(16)+'  ( '+O+' bits)'),row('physical address (after translation)','0x'+pa(va).toString(16)),
    el('p',{class:'say',text:L(`The low ${O} bits of any address are always the offset and never change in translation. Only the page number is looked up in the table.`,`Kisi bhi address ke neeche ke ${O} bits hamesha offset hote hain aur translation mein nahi badalte. Sirf page number table mein dekha jaata hai.`)}));
  };
  const sl=slider(L('Virtual address','Virtual address'),0,(1<<(O+W))-1,1,va,v=>'0x'+v.toString(16),v=>{va=v;draw()});
  BOX.before(sl);draw();onLang(draw);
})();
