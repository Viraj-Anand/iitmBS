tracer('d-overflow',[['overflowing a 16-byte buffer',
 ['char buf[16];','gets(buf); // no length check','// buf is full, writing continues...','// ...into the saved frame pointer...','// ...into the saved return address','function returns: jumps to whatever address is now there'],
 [[0,{stack:'[buf: empty][saved fp][return addr: real_caller]'},'The buffer is allocated right below the saved frame pointer and return address.'],
  [1,{stack:'[buf: 16 bytes of input][saved fp][return addr: real_caller]'},'Up to 16 bytes fit safely inside buf.'],
  [2,{stack:'[buf: overflowed][saved fp: OVERWRITTEN][return addr: real_caller]'},'Input past 16 bytes spills into the next stack slot, the saved frame pointer.'],
  [3,{stack:'[buf: overflowed][saved fp: OVERWRITTEN][return addr: OVERWRITTEN]'},'More input reaches the saved return address itself.'],
  [4,{stack:'[buf: overflowed][saved fp: OVERWRITTEN][return addr: attacker_code]'},'The attacker has chosen exactly which bytes land here: the address of code they want run.'],
  [5,{stack:'control redirected'},'When the function returns, the CPU jumps to attacker_code instead of the real caller.']]]]);
