const mem={
 wave:'[[Samples = rate x seconds. ~~ Samples = rate x seconds.]]',
 features:'[[Spectrogram: frequency against time. ~~ Spectrogram: frequency banaam time.]]',
 conv:'[[floor((L + 2p - k) / s) + 1. ~~ floor((L + 2p - k) / s) + 1.]]',
 models:'[[Pool over time, then classify. ~~ Time par pool, phir classify.]]',
 training:'[[no_grad for extraction; warmup raises the rate. ~~ Extraction mein no_grad; warmup rate badhata hai.]]'};
module.exports={mem,sheet:[['Audio',[
 ['Samples','[[waveform ~~ waveform]]','n=sr\\cdot t','wave','wave'],
 ['Features','[[spectrogram ~~ spectrogram]]','=mel, hop length','features','features'],
 ['Conv1d','[[length ~~ lambai]]','\\lfloor(L+2p-k)/s\\rfloor+1','conv','conv'],
 ['Pooling','[[fixed vector ~~ fixed vector]]','=mean over time','models','models'],
 ['Warmup','[[rate ~~ rate]]','\\eta_{max}\\,t/W','training','training']]]],
mistakes:['[[Feeding audio at the wrong sample rate. ~~ Galat sample rate ka audio dena.]]','[[Forgetting the plus 1 in the length formula. ~~ Length formula ka plus 1 bhoolna.]]','[[Leaving gradients on during extraction. ~~ Extraction mein gradients on rakhna.]]']};
