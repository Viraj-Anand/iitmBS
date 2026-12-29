sorter('d-scale',[['Nominal','Nominal'],['Ordinal','Ordinal'],['Interval','Interval'],['Ratio','Ratio']],[
  ['Blood group of a patient','Mareez ka blood group',0,'Groups with no order.','Groups, koi order nahi.'],
  ['Rank in a race (1st, 2nd, 3rd)','Race mein rank (1st, 2nd, 3rd)',1,'Order, but the gaps differ.','Order hai par gap alag-alag.'],
  ['Temperature in degrees Celsius','Celsius mein temperature',2,'Zero is a chosen point, not "no heat".','Zero chuna hua point hai, "garmi nahi" nahi.'],
  ['Monthly income in rupees','Mahine ki income rupaye mein',3,'Zero means none, ratios make sense.','Zero matlab kuch nahi, ratio ka matlab hai.'],
  ['Roll number','Roll number',0,'A label written with digits.','Digits mein likha label.'],
  ['T-shirt size: S, M, L, XL','T-shirt size: S, M, L, XL',1,'Ordered categories.','Order wali categories.'],
  ['Year of birth','Janam ka saal',2,'Differences make sense, year 0 is arbitrary.','Antar ka matlab hai, saal 0 manmaana hai.'],
  ['Time taken to finish a test','Test khatam karne ka time',3,'Twice the time is meaningful.','Do guna time ka matlab hai.']]);
sorter('d-kind',[['Descriptive','Descriptive'],['Inferential','Inferential']],[
  ['The average mark of these 40 students is 62.','In 40 students ka average 62 hai.',0,'It only summarises the data in hand.','Sirf haath ke data ka saar.'],
  ['From 500 voters we estimate that 46% of the state supports the plan.','500 voters se andaaza: state ke 46% plan ke saath.',1,'A sample speaks for a population.','Sample, population ke liye bol raha hai.'],
  ['The chart shows sales for each month of last year.','Chart pichhle saal ke har mahine ki sales dikhata hai.',0,'A picture of observed data.','Dekhe hue data ki tasveer.'],
  ['This drug trial suggests the medicine will help patients in general.','Ye trial batata hai dawa aam mareezon ko fayda degi.',1,'It goes beyond the people tested.','Test kiye logon se aage ki baat.']]);
