const mem={
 vad:'[[Keep speech only. ~~ Sirf speech rakho.]]',
 embed:'[[One vector per segment; mono 16 kHz. ~~ Har segment ek vector; mono 16 kHz.]]',
 cluster:'[[Merge closest; threshold decides the count. ~~ Paas wale jodo; threshold ginti tay karta.]]',
 join:'[[Give each text the most overlapping speaker. ~~ Har text ko sabse overlap wala speaker.]]'};
module.exports={mem,sheet:[['Diarization',[
 ['VAD','[[first stage ~~ pehla stage]]','=speech or not','vad','vad'],
 ['Embedding','[[voice vector ~~ aawaaz vector]]','=ECAPA','embed','embed'],
 ['Clustering','[[labels ~~ labels]]','=agglomerative, cosine','cluster','cluster'],
 ['Transcript','[[words ~~ shabd]]','=Whisper plus overlap','join','join']]]],
mistakes:['[[Expecting real names from diarization. ~~ Diarization se asli naam ki ummeed.]]','[[Feeding stereo or the wrong rate. ~~ Stereo ya galat rate dena.]]','[[Using very short segments. ~~ Bahut chhote segments.]]']};
