const mem={
 ctc:'[[Merge repeats, then drop blanks. ~~ Repeats milao, phir blank hatao.]]',
 wav2vec:'[[Array in, logits over characters out. ~~ Array andar, character logits bahar.]]',
 whisper:'[[Encoder decoder on log mel; Seq2SeqTrainer. ~~ Log mel par encoder decoder; Seq2SeqTrainer.]]',
 wer:'[[(S + D + I) / N, can pass 1. ~~ (S + D + I) / N, 1 se upar ho sakta.]]'};
module.exports={mem,sheet:[['ASR',[
 ['CTC','[[alignment free ~~ alignment ke bina]]','=merge then remove blank','ctc','ctc'],
 ['Wav2Vec2','[[raw audio ~~ kachcha audio]]','=processor, logits, argmax','wav2vec','wav2vec'],
 ['Whisper','[[seq2seq ~~ seq2seq]]','=load_in_8bit','whisper','whisper'],
 ['WER','[[metric ~~ metric]]','(S+D+I)/N','wer','wer']]]],
mistakes:['[[Removing blanks before merging repeats. ~~ Repeats se pehle blank hataana.]]','[[Passing a file path to the processor. ~~ Processor ko file path.]]','[[Calling logits probabilities. ~~ Logits ko probability kehna.]]']};
