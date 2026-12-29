(function(){
function sddDemo(){
  sorter('d-sdd',
    [L('Synthesized','Synthesized'),L('Inherited','Inherited')],
    [
      ['E.val = E1.val + E2.val (computed from E\u2019s own children E1, E2)','E.val = E1.val + E2.val (E ke apne children E1, E2 se)',0,'Only children\u2019s attributes are used - this flows bottom-up, so it is synthesized.'],
      ['L.type is copied down from D.type (the declared type, passed into a list of variable names)','L.type D.type se copy hota hai (declared type, variable names ki list mein pass hota hai)',1,'This comes from a parent/sibling (D), flowing top-down - that is inherited.'],
      ['T.val = num.lexval (a leaf copying the token\u2019s own value)','T.val = num.lexval (leaf apne token ki value copy karta hai)',0,'A leaf\u2019s own attribute from its token is treated as synthesized.'],
      ['E2.inh = E1.syn (passed sideways from one sibling to the next)','E2.inh = E1.syn (ek sibling se agle sibling tak sideways)',1,'This flows from one child to a later sibling, not from E2\u2019s own children - inherited.'],
    ]);
}
function convertDemo(){
  sorter('d-convert',
    [L('Implicit (automatic)','Implicit (automatic)'),L('Needs an explicit cast','Explicit cast chahiye'),L('Not allowed at all','Bilkul allowed nahi')],
    [
      ['int used where a float is expected','int, jahan float expect hai',0,'Widening int to float never loses information, so it is done silently.'],
      ['float used where an int is expected','float, jahan int expect hai',1,'Narrowing can lose the fractional part, so most languages require an explicit cast.'],
      ['a string used where an int is expected (no numeric relationship)','string, jahan int expect hai (koi numeric relation nahi)',2,'There is no safe numeric conversion between an arbitrary string and an int, so this is simply a type error.'],
      ['a function pointer used where an int is expected','function pointer, jahan int expect hai',2,'These are unrelated types; no implicit or explicit numeric conversion applies.'],
    ]);
}
sddDemo(); convertDemo();
})();
