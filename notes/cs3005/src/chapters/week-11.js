(()=>{let a=2,b=3,safe=false;const box=el('div',{class:'vars'}),m=say();
  const draw=()=>{const text=safe?`((${a} + ${b}) * (${a} + ${b}))`:`${a} + ${b} * ${a} + ${b}`,v=safe?(a+b)**2:a+b*a+b;
    box.replaceChildren(...[['#define',safe?'SQ(x) ((x) * (x))':'SQ(x) x * x'],[L('call','call'),`SQ(${a} + ${b})`],[L('expands to','banta hai'),text],[L('value','value'),v]].map(([n,t])=>el('div',{},el('small',{text:n}),el('b',{text:String(t)}))));
    m.textContent=safe?L('With brackets the sum is computed first.','Brackets ke saath pehle jod hota hai.'):L('Without brackets the multiplication in the middle happens first.','Brackets ke bina beech wala guna pehle hota hai.')};
  body('d-macro').append(row(choice('brackets',[['no brackets',false],['brackets',true]],safe,v=>{safe=v;draw()})),slider('a',1,9,1,a,v=>String(v),v=>{a=v;draw()}),slider('b',1,9,1,b,v=>String(v),v=>{b=v;draw()}),box,m);onLang(draw)})();
sorter('d-pre',['kept','removed'],[
 ['X is not defined. The line between #ifdef X and #endif.','X defined nahi. #ifdef X aur #endif ke beech ki line.',1,'ifdef is false, so the line is dropped.','ifdef false, line hat gayi.'],
 ['X is not defined. The line between #ifndef X and #endif.','X defined nahi. #ifndef X aur #endif ke beech ki line.',0,'ifndef means if not defined.','ifndef yaani agar defined nahi.'],
 ['X was defined, then #undef X. The #else part of #ifdef X.','X define hua, phir #undef X. #ifdef X ka #else hissa.',0,'After undef X is not defined, so else is kept.','undef ke baad X nahi, isliye else bachta hai.'],
 ['#define N 0. The line between #if N and #endif.','#define N 0. #if N aur #endif ke beech ki line.',1,'N is 0, which is false.','N = 0 yaani false.'],
 ['#define N 0. The line between #ifdef N and #endif.','#define N 0. #ifdef N aur #endif ke beech ki line.',0,'ifdef asks only whether N is defined, not its value.','ifdef sirf poochhta hai N defined hai ya nahi.']]);
