(()=>{
  sorter('d-chart',[['Line'],['Bar'],['Histogram'],['Scatter']],[
    ['Daily visitors over one year.','Ek saal ke rozana visitors.',0,'Time goes along the line.','Waqt line ke saath chalta hai.'],
    ['Sales of five cities last month.','Pichhle mahine paanch shehron ki sales.',1,'Lengths compare categories well.','Lambai se categories ki achhi tulna.'],
    ['How the marks of 500 students are spread.','500 students ke marks kaise phaile hain.',2,'Bins show the spread of one number.','Bins ek number ka phailaav dikhate hain.'],
    ['Whether study hours go with marks.','Padhai ke ghante marks se jude hain ya nahi.',3,'Two numbers, one dot each.','Do numbers, har ek ka ek dot.']]);
  calc('d-axisy',[['axis starts at',0,95,5,0]],([a])=>{const r=(110-a)/(100-a);return{head:['shop','units','bar height drawn'],rows:[['A',100,100-a],['B',110,110-a]],note:L(`B looks ${fx(r)} times as tall as A. The real ratio is 1.10.`,`B, A se ${fx(r)} guna ooncha dikhta hai. Asli ratio 1.10 hai.`)}});
})();
