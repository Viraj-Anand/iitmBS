const mem={
 speecht5:'[[Text plus speaker embedding gives a spectrogram. ~~ Text aur speaker embedding se spectrogram.]]',
 fastspeech:'[[Durations first, frames in parallel. ~~ Pehle durations, frames samaantar.]]',
 vocoder:'[[Vocoder: spectrogram to audio. ~~ Vocoder: spectrogram se audio.]]',
 prep:'[[Resample, clean text, filter long ones. ~~ Resample, text saaf, lambe hatao.]]'};
module.exports={mem,sheet:[['TTS',[
 ['SpeechT5','[[acoustic model ~~ acoustic model]]','=generate_speech','speecht5','speecht5'],
 ['FastSpeech','[[non autoregressive ~~ non autoregressive]]','=duration predictor','fastspeech','fastspeech'],
 ['Vocoder','[[waveform ~~ waveform]]','=HiFi-GAN','vocoder','vocoder'],
 ['Data','[[preparation ~~ tayyari]]','=16 kHz, clean text','prep','prep']]]],
mistakes:['[[Leaving out the speaker embedding. ~~ Speaker embedding chhodna.]]','[[Expecting a waveform straight from the acoustic model. ~~ Acoustic model se seedha waveform.]]','[[Mixing sample rates. ~~ Sample rate milana.]]']};
