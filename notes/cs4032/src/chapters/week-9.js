(function(){
function cseDemo(){
  sorter('d-cse',
    [L('Common subexpression elimination','Common subexpression elimination'),L('Copy propagation','Copy propagation'),L('Dead code elimination','Dead code elimination')],
    [
      ['t1 = b*c; ... ; t2 = b*c;  (b, c unchanged in between)','t1 = b*c; ... ; t2 = b*c;  (bich mein b, c nahi badle)',0,'The second computation repeats the first exactly, so t2 can just reuse t1.'],
      ['x = y; ... ; z = x + 1;  (x never reassigned in between)','x = y; ... ; z = x + 1;  (bich mein x kabhi reassign nahi hua)',1,'x is just a copy of y, so x+1 can be rewritten directly as y+1.'],
      ['t1 = a + b; (t1 is never used anywhere after this)','t1 = a + b; (t1 iske baad kabhi use nahi hota)',2,'A computed value that is never read again can simply be deleted.'],
      ['t3 = m*n; ... ; t4 = m*n;  (m, n unchanged in between)','t3 = m*n; ... ; t4 = m*n;  (bich mein m, n nahi badle)',0,'Same pattern as the first case: identical operands, unchanged in between, so t4 can reuse t3 instead of recomputing.'],
    ]);
}
cseDemo();
})();
