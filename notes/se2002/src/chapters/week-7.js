panel("d-axis",[["s","axis starts at",0,95,5,0]],({s})=>{const v=[["A",96],["B",100]],h=x=>Math.max(0,x-s),ratio=h(100)/h(96);
 return[[plot({x:[0,3],y:[0,100-s+5],lines:[[1,0,1,h(96),"--a"],[2,0,2,h(100),"--o"]]})],`B is ${fx((100/96-1)*100,1)}% larger than A, but the drawn bar is ${fx((ratio-1)*100,0)}% taller.`,`B, A se ${fx((100/96-1)*100,1)}% bada hai, par bana bar ${fx((ratio-1)*100,0)}% ooncha.`]});
sorter("d-viz",[["Bar","Bar"],["Line","Line"],["Scatter","Scatter"],["Heat map","Heat map"]],[
 ["Daily active users over a year","Saal bhar ke daily active users",1,"time runs along the axis.","samay axis par."],
 ["Revenue of five regions","Paanch region ki revenue",0,"separate categories.","alag category."],
 ["Study hours against exam score","Padhai ke ghante banaam marks",2,"two numbers for each student.","har student ke do number."],
 ["Traffic for every hour of every weekday","Har weekday ke har ghante ka traffic",3,"a grid of two categories with a value.","do category ka grid aur ek value."]]);
