(()=>{let mode='row';const n=[[60,40],[20,80]],ages=['18-30','31+'];const box=body('d-cross'),out=el('div'),m=say();
  const draw=()=>{const col=[n[0][0]+n[1][0],n[0][1]+n[1][1]],cell=(i,j)=>mode==='count'?n[i][j]:Math.round(100*n[i][j]/(mode==='row'?n[i][0]+n[i][1]:col[j]))+'%';
    out.replaceChildren(table([L('Age','Age'),L('Likes','Pasand'),L('Does not','Napasand')],ages.map((a,i)=>[a,cell(i,0),cell(i,1)])));
    m.textContent=mode==='row'?L('Within each age group: 60% of the young like it against 20% of the older. This shows the effect of age.','Har age group ke andar: young mein 60% pasand, bade mein 20%. Ye age ka asar dikhata hai.'):mode==='col'?L('Among those who like it, 75% are young. This profiles the fans, it does not compare the groups.','Pasand karne walon mein 75% young. Ye fans ki profile hai, groups ki tulna nahi.'):L('Raw counts. Each group has 100 people.','Kachche counts. Har group mein 100 log.')};
  onLang(()=>{box.replaceChildren(row(choice(L('Show','Dikhao'),[[L('Counts','Counts'),'count'],[L('Row %','Row %'),'row'],[L('Column %','Column %'),'col']],mode,v=>{mode=v;draw()})),out,m);draw()})})();
sorter('d-claim',[['Fair','Sahi'],['Not fair','Sahi nahi']],[
 ['"Of 400 users, 62% would recommend us."','"400 users mein 62% recommend karenge."',0,'The base is given.','Base diya hai.'],
 ['"Sales rose after the ad, so the ad alone caused the rise."','"Ad ke baad sales badhi, to sirf ad hi wajah."',1,'Price, season or rivals may explain it.','Price, season ya rival bhi wajah ho sakte hain.'],
 ['"80% of dealers are unhappy" based on 5 dealers','5 dealers ke aadhar par "80% dealers naraaz"',1,'Too small a base for a percentage.','Percentage ke liye base bahut chhota.'],
 ['"The two brands differ by one point, which is not significant here."','"Dono brand mein ek point ka farak, jo yahan significant nahi."',0,'It does not overstate the gap.','Gap ko badha chadha kar nahi bataya.']]);
