const mem={
 stem:'[[Stem: rules, fast, rough. Lemma: lexicon, correct word. ~~ Stem: niyam, tez, mota. Lemma: lexicon, sahi shabd.]]',
 morph:'[[Free stands alone, bound attaches. ~~ Free akela, bound judta.]]',
 fsm:'[[FSA recognises, FST translates. ~~ FSA pehchaanta, FST badalta.]]',
 bpe:'[[Merge the most frequent adjacent pair, repeat. ~~ Sabse zyada padosi jodi jodo, dohrao.]]'};
module.exports={mem,sheet:[['Preprocessing',[
 ['Stem or lemma','[[reduce forms ~~ roop ghatana]]','=rules vs lexicon','stem','stem'],
 ['Morpheme','[[smallest meaning ~~ sabse chhota arth]]','=free, bound','morph','morph'],
 ['FSA and FST','[[machines ~~ machines]]','=recognise, transduce','fsm','fsm'],
 ['BPE','[[subwords ~~ subwords]]','=merge top pair','bpe','bpe']]]],
mistakes:['[[Saying a stemmer always gives real words. ~~ Stemmer ko hamesha asli shabd dene wala maanna.]]','[[Counting BPE pairs without word frequency. ~~ Frequency ke bina BPE jodi ginna.]]','[[Calling an FSA a translator. ~~ FSA ko translator kehna.]]']};
