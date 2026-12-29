(()=>{const box=body("d-git"),m=say(),t=el("div");let at=0;
 const P=[["working folder","working folder"],["staging area","staging area"],["local history","local history"],["server","server"]];
 function draw(note){t.replaceChildren(kitTable([L("place","jagah"),L("has your change?","badlav yahan?")],P.map((p,i)=>[L(p[0],p[1]),i<=at?L("yes","haan"):L("no","nahi")])));m.textContent=note||L("Edit made. Nothing is saved in git yet.","Edit ho gaya. Git mein abhi kuch save nahi.")}
 const go=(need,en,hi)=>()=>{if(at===need){at++;draw(L(en,hi))}else draw(L("That command has nothing to move at this stage.","Is stage par is command ke paas khiskane ko kuch nahi."))};
 box.append(row(btn("git add",go(0,"Staged.","Stage ho gaya.")),btn("git commit",go(1,"Committed on your machine.","Aapki machine par commit.")),btn("git push",go(2,"Now others can fetch it.","Ab doosre le sakte hain.")),btn(L("reset demo","reset"),()=>{at=0;draw()},"btn quiet")),t,m);draw();onLang(()=>draw())})();
sorter("d-cmd",[["grep","grep"],["wc -l","wc -l"],["git log","git log"],["uniq -c","uniq -c"]],[
 ["Show only the lines of a log that contain ERROR","Log ki sirf ERROR wali lines dikhao",0,"it filters lines by a pattern.","ye pattern se lines chhaantta hai."],
 ["Count the rows of a file","File ki rows gino",1,"it counts lines.","ye lines ginta hai."],
 ["See who committed what and when","Dekho kisne kab kya commit kiya",2,"it lists history.","ye history dikhata hai."],
 ["After sorting, count how often each line repeats","Sort ke baad har line kitni baar, gino",3,"it counts neighbouring repeats.","ye saath wali dohraav ginta hai."]]);
