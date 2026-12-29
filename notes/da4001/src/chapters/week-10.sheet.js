const mem={
 parts:'[[Trend is direction, season repeats, the rest is noise. ~~ Trend disha, season dohraav, baaki noise.]]',
 split:'[[Past trains, future tests. Never shuffle. ~~ Past se train, future se test. Shuffle nahi.]]'};
module.exports={mem,sheet:[['Time series',[
 ['Decompose','[[parts ~~ hisse]]','y=T+S+R','parts','parts'],
 ['Moving average','[[smooth ~~ smooth]]','=rolling(w).mean()','[[Wider: smoother, slower. ~~ Chaudi: smooth, dheemi.]]','smooth'],
 ['Forecast tools','[[models ~~ models]]','=Prophet (ds, y), DeepAR','[[DeepAR learns across series. ~~ DeepAR kai series se seekhta hai.]]','models'],
 ['Error','[[compare forecasts ~~ forecast tulna]]','\\text{MAE}=\\tfrac1n\\sum|y-\\hat y|','split','split'],
 ['Anomaly','[[odd points ~~ ajeeb points]]','|y-\\mu|>k\\sigma','[[Or outside the interval. ~~ Ya interval ke bahar.]]','anomaly']]]],
mistakes:['[[Shuffling before splitting. ~~ Split se pehle shuffle.]]','[[Comparing with no naive baseline. ~~ Naive baseline se tulna na karna.]]','[[Using MAPE when actual values are zero. ~~ Actual zero hone par MAPE.]]']};
