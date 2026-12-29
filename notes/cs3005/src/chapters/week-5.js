(()=>{const code=['void show(int n) {','  if (n == 0) return;','  printf("%d", n);','  show(n - 1);','  printf("%d", n);','}','show(3);'],st=[];let out='';const stack=[];
  const s=(line,en,hi)=>st.push([line,{stack:stack.join(' > ')||'-',output:out||'-'},en,hi]);
  s(6,'main calls show(3).','main show(3) call karta hai.');
  (function f(n){stack.push('show('+n+')');if(n===0){s(1,'Base case: return without printing.','Base case: bina chhape lauto.');stack.pop();return}
    out+=n;s(2,'Print '+n+' on the way down.','Neeche jaate hue '+n+' chhapo.');f(n-1);out+=n;s(4,'Back in show('+n+'): print '+n+' again.','Wapas show('+n+') mein: '+n+' phir chhapo.');stack.pop()})(3);
  tracer('d-rec',[['rec',code,st]])})();
tracer('d-copy',[['swap',['void swap(int x, int y) {','  int t = x;','  x = y;','  y = t;','}','int a = 3, b = 8;','swap(a, b);'],
 [[5,{a:3,b:8,x:'-',y:'-'},'main owns a and b.','a aur b main ke hain.'],[6,{a:3,b:8,x:3,y:8},'The call copies the values into x and y.','Call values ko x, y mein copy karta hai.'],[1,{a:3,b:8,x:3,y:8,t:3},'t keeps x.','t mein x rakho.'],[2,{a:3,b:8,x:8,y:8,t:3},'x takes y.','x = y.'],[3,{a:3,b:8,x:8,y:3,t:3},'The copies are swapped.','Copies swap ho gayi.'],[6,{a:3,b:8,x:'-',y:'-'},'The function ends. The copies vanish, a and b are unchanged.','Function khatam. Copies gayab, a aur b wahi.']]]]);
