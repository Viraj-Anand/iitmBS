explore('d-quote',[
 ['double','x=5\necho "cost: $x"\n\ncost: 5','Double quotes let $ expand.','Double quote mein $ expand hota hai.'],
 ['single','x=5\necho \'cost: $x\'\n\ncost: $x','Single quotes keep every character.','Single quote har character waisa hi rakhta hai.'],
 ['spaces','y="a    b"\necho $y\necho "$y"\n\na b\na    b','Unquoted, the value is split into words and echo joins them with one space.','Bina quote value words mein tootti hai aur echo ek space se jodta hai.'],
 ['child','x=1\n(x=2; echo $x)\necho $x\n\n2\n1','Brackets make a subshell. Its change is lost when it ends.','Bracket subshell banata hai. Uska badlaav uske saath khatam.'],
 ['export','a=1; export b=2\nbash -c \'echo "[$a][$b]"\'\n\n[][2]','Only the exported variable reaches the child.','Sirf export kiya variable child tak jaata hai.']]);
(()=>{
  let st='none';const out=el('div'),m=say();
  const acts={start:['none','fg','$ sleep 100'],stop:['fg','stopped','Ctrl+Z'],bg:['stopped','bg','$ bg'],fg:['bg stopped','fg','$ fg'],int:['fg','none','Ctrl+C']};
  const names={none:['no job','koi job nahi'],fg:['running in the foreground','foreground mein chal rahi'],stopped:['stopped','ruki hui'],bg:['running in the background','background mein chal rahi']};
  let lastLine='';
  function draw(){out.replaceChildren(row(...[['sleep 100','start'],['Ctrl+Z','stop'],['bg','bg'],['fg','fg'],['Ctrl+C','int']].map(([t,k])=>{const b=btn(t,()=>{st=acts[k][1];lastLine=acts[k][2];draw()},'btn quiet');b.disabled=!acts[k][0].split(' ').includes(st);return b})),pre(lastLine||'$'),m);m.textContent=L(`The job is ${names[st][0]}.`,`Job ${names[st][1]} hai.`)}
  body('d-job').append(out);onLang(draw);
})();
