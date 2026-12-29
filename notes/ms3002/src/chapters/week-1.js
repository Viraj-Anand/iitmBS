calc('d-size',[['e','Allowed error for a percentage (+/- %)','Percentage mein allowed error (+/- %)',2,15,1,10],['s','Std deviation of the score','Score ka std deviation',.3,2,.01,.67],['m','Allowed error in score points','Score points mein allowed error',.05,.5,.05,.1]],v=>{
  const p=Math.round(1.96**2*.25/(v.e/100)**2),q=Math.round((1.96*v.s/v.m)**2);
  return{head:[['Metric','Metric'],['Sample size','Sample size']],rows:[[['Percentage (p = 0.5)','Percentage (p = 0.5)'],p],[['Mean score','Mean score'],q]],say:['95% confidence, z = 1.96. n grows with the square: half the error needs four times the sample.','95% confidence, z = 1.96. n square se badhta hai: aadha error chahiye to chaar guna sample.']}});
sorter('d-source',[['Retail audit'],['Consumer panel'],['TV audience panel'],['Ad expenditure track'],['Readership survey']],[
 ['Market share of biscuit brands in grocery shops','Kirana dukaanon mein biscuit brands ka market share',0,'Sales at the shop come from a retail audit.','Dukaan ki sales retail audit se aati hai.'],
 ['Age and SEC of people who buy our shampoo','Humara shampoo khareedne walon ki age aur SEC',1,'Who buys is a consumer panel question.','Kaun khareedta hai, ye consumer panel ka sawaal hai.'],
 ['How many seconds of TV spots our rival bought last month','Rival ne pichhle mahine kitne seconds TV spot khareede',3,'Space and time bought come from ad tracking.','Khareeda hua time aur jagah ad tracking se.'],
 ['Total TRPs of our new campaign','Naye campaign ke kul TRP',2,'TRPs come from the TV audience panel.','TRP TV audience panel se aate hain.'],
 ['Profile of readers of a Tamil daily','Tamil akhbaar ke readers ki profile',4,'Readers come from the readership survey.','Readers readership survey se.'],
 ['From which brands are we gaining users?','Hum kin brands se users jeet rahe hain?',1,'Switching needs the same homes tracked over time.','Switching ke liye wahi ghar time ke saath track chahiye.']]);
