calc('d-center',[['x','Fifth value','Paanchvi value',0,200,1,8]],v=>{const a=[4,6,6,7,v.x],s=[...a].sort((p,q)=>p-q),mean=a.reduce((p,q)=>p+q)/5,c={};a.forEach(z=>c[z]=(c[z]||0)+1);const top=Math.max(...Object.values(c)),mode=Object.keys(c).filter(k=>c[k]===top);
  return{rows:[[['Data','Data'],a.join(', ')],[['Mean','Mean'],f2(mean)],[['Median','Median'],s[2]],[['Mode','Mode'],mode.join(', ')],[['Range','Range'],s[4]-s[0]]],say:['The mean follows the far value. The median stays near the middle of the group.','Mean door wali value ke peeche jata hai. Median group ke beech ke paas rehta hai.']}});
sorter('d-test',[['Paired t'],['Independent t'],['ANOVA'],['z for proportions'],['Chi square']],[
 ['Mean rating by the same 40 users before and after a new app design','Wahi 40 users ki naye app design se pehle aur baad mean rating',0,'Same people, two readings of a mean.','Wahi log, mean ki do readings.'],
 ['Share of people who recall our ad in Delhi and in Chennai','Delhi aur Chennai mein ad yaad rakhne walon ka share',3,'Two percentages.','Do percentages.'],
 ['Mean basket value in four store formats','Chaar store formats mein mean basket value',2,'Four groups of means.','Means ke chaar groups.'],
 ['Is the age mix of our sample the same as the census age mix?','Kya sample ka age mix census jaisa hai?',4,'Category counts against expected counts.','Category counts banaam expected counts.'],
 ['Mean monthly spend of members and of non members','Members aur non members ka mean monthly kharch',1,'Two separate groups.','Do alag groups.'],
 ['NPS of our brand against NPS of a rival','Humare brand aur rival ka NPS',3,'NPS is built from percentages.','NPS percentages se banta hai.']]);
