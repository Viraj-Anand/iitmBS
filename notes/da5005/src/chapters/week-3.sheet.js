const mem={
 nb:'[[Prior times word likelihoods, with smoothing. ~~ Prior guna shabd likelihoods, smoothing ke saath.]]',
 hmm:'[[Transition times emission along the path. ~~ Raaste par transition guna emission.]]',
 crf:'[[CRF: whole sentence features, one global normalisation. ~~ CRF: poore vaakya ke features, ek global normalisation.]]',
 metrics:'[[Precision over predicted, recall over actual. ~~ Precision predicted par, recall actual par.]]'};
module.exports={mem,sheet:[['Tagging',[
 ['Naive Bayes','[[classify ~~ classify]]','P(c)\\prod P(w|c)','nb','nb'],
 ['HMM','[[generative ~~ generative]]','\\prod P(t_i|t_{i-1})P(w_i|t_i)','hmm','hmm'],
 ['CRF','[[discriminative ~~ discriminative]]','P(t|w)','crf','crf'],
 ['F1','[[balance ~~ santulan]]','2PR/(P+R)','metrics','metrics']]]],
mistakes:['[[Mixing forward (sum) with Viterbi (max). ~~ Forward (jod) aur Viterbi (max) milana.]]','[[Skipping smoothing for unseen words. ~~ Unseen shabd ke liye smoothing chhodna.]]','[[Averaging precision and recall instead of the harmonic mean. ~~ Harmonic mean ke bajaye average.]]']};
