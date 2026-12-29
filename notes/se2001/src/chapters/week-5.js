(()=>{
  let n=6,mode='all';const box=body('d-loop'),ctl=el('div');box.append(ctl);
  const code=()=>`s=0\nfor ((i=1; i<=${n}; i++)); do\n${mode==='skip'?'  (( i % 2 == 0 )) && continue\n':mode==='stop'?'  (( i > 3 )) && break\n':''}  s=$((s+i))\ndone\necho $s`;
  const reset=stepper(box,()=>{let s=0;const S=[['Start: s is 0.','Shuru: s = 0.',pre(code())]];for(let i=1;i<=n;i++){if(mode==='stop'&&i>3){S.push([`i=${i}: break, the loop ends.`,`i=${i}: break, loop khatam.`,pre(code())]);break}if(mode==='skip'&&i%2===0){S.push([`i=${i}: continue, s stays ${s}.`,`i=${i}: continue, s = ${s} hi.`,pre(code())]);continue}s+=i;S.push([`i=${i}: s becomes ${s}.`,`i=${i}: s = ${s}.`,pre(code())])}S.push([`echo prints ${s}.`,`echo ${s} chhapta hai.`,pre(code())]);return S});
  const draw=()=>{ctl.replaceChildren(row(choice(L('Loop body','Loop body'),[[L('plain','saada'),'all'],['continue','skip'],['break','stop']],mode,v=>{mode=v;draw();reset()})),slider('n',2,8,1,n,String,v=>{n=v;reset()}))};onLang(draw)
})();
(()=>{
  const J=[['*/15 * * * *',['every 15 minutes','har 15 minute']],['0 2 * * *',['every day at 02:00','roz 02:00']],['30 9 * * 1-5',['09:30 Monday to Friday','Somvaar se Shukravaar 09:30']],['0 */6 * * *',['every 6 hours, on the hour','har 6 ghante']],['* 2 * * *',['every minute from 02:00 to 02:59','02:00 se 02:59 har minute']],['0 0 1 1 *',['midnight on 1 January','1 January ki aadhi raat']]];
  let k=0;const out=el('div');
  function draw(){const f=J[k][0].split(' ');out.replaceChildren(row(choice('crontab',J.map((j,i)=>[j[0],i]),k,i=>{k=i;draw()})),tbl(['minute','hour','day','month','weekday'],[f]),line(L(J[k][1][0],J[k][1][1])),line(L(`On a day it runs, it starts ${A.perDay(f[0],f[1])} time(s).`,`Jis din chalta hai, ${A.perDay(f[0],f[1])} baar shuru hota hai.`)))}
  body('d-cron').append(out);onLang(draw);
})();
