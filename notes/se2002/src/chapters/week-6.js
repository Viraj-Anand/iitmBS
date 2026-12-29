panel("d-pr",[["t","flag if score at least",1,9,1,5]],({t})=>{const pos=[9,8,8,7,5,3],neg_=[7,6,5,4,3,3,2,2,1,1];
 const tp=pos.filter(x=>x>=t).length,fp=neg_.filter(x=>x>=t).length,fn=pos.length-tp,tn=neg_.length-fp;
 return[[kitTable(["",L("flagged","flagged"),L("not flagged","nahi")],[[L("fraud","fraud"),tp,fn],[L("normal","normal"),fp,tn]]),kitTable([L("measure","maap"),L("value","value")],[["precision",tp+fp?fx(tp/(tp+fp),2):"-"],["recall",fx(tp/pos.length,2)],["accuracy",fx((tp+tn)/16,2)]])],`Threshold ${t}. Lowering it catches more fraud and raises more false alarms.`,`Threshold ${t}. Ghatane par zyada fraud pakde jaate hain aur jhoothe alarm bhi badhte hain.`]});
sorter("d-leak",[["Leakage","Leakage"],["Fine","Theek"]],[
 ["The scaler is fitted on all rows, then the data is split","Scaler saari rows par fit, phir split",0,"test information reaches training.","test ki jaankari training mein gayi."],
 ["Split first, then fit the scaler on training rows only","Pehle split, phir scaler sirf training rows par",1,"the test part stays unseen.","test hissa andekha raha."],
 ["A feature is the refund date, used to predict whether an order will be refunded","Order refund hoga ya nahi, iske liye refund date feature",0,"it exists only after the outcome.","ye natije ke baad hi banti hai."],
 ["Each customer’s rows are all in either training or test","Har customer ki saari rows ya training mein ya test mein",1,"no person is in both.","koi insaan dono mein nahi."]]);
