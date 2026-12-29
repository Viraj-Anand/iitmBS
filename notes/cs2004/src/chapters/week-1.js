sorter("d-task",[["Regression"],["Classification"],["Dimensionality reduction"],["Density estimation"]],[
 ["Predict tomorrow’s temperature in degrees","Kal ka taapmaan degrees mein predict karo",0,"The output is a real number with a known past answer.","Output ek real number hai aur purane jawab maaloom hain."],
 ["Decide if an X ray shows a fracture","Batao X ray mein fracture hai ya nahi",1,"Two categories, learnt from labelled images.","Do categories, labelled images se seekha."],
 ["Store each 64 by 64 face with 30 numbers","Har 64 by 64 chehre ko 30 numbers mein rakho",2,"A shorter code for each point, no labels.","Har point ka chhota code, koi label nahi."],
 ["Flag a card payment that is very unlike earlier ones","Pichhle payments se bahut alag card payment pakdo",3,"We model what is usual and flag low probability.","Jo aam hai uska model banate hain aur kam probability wale pakadte hain."],
 ["Read which digit, 0 to 9, is written","Likha hua digit, 0 se 9, padho",1,"Digits are classes, not quantities to measure.","Digits classes hain, naapne wali maatra nahi."],
 ["Estimate the resale price of a scooter","Scooter ki resale keemat ka andaaza lagao",0,"A price is a quantity.","Keemat ek maatra hai."]]);
panel("d-fit",[["w","slope w",-3,3,.1,1],["b","intercept b",-4,4,.1,0]],v=>{const P=[[1,3],[2,4],[3,8],[4,9]];let t=0;
 const rows=P.map(([x,y])=>{const p=v.w*x+v.b,e=(p-y)**2;t+=e;return[x,y,fx(p,1),fx(e,2)]});const mse=t/4;
 return[[kitTable(["x","y","f(x)",L("squared error","squared error")],rows),plot({x:[0,5],y:[-2,12],curves:[[x=>v.w*x+v.b,"--a"]],dots:P.map(p=>[...p,"--b"])})],
  `Mean squared error = ${mse.toFixed(3)}. Try to get below 0.5.`,`Mean squared error = ${mse.toFixed(3)}. Ise 0.5 se neeche laane ki koshish karo.`]});
