const mem={
 pipeline:'[[Normalise, pre-tokenise, model, post process. ~~ Normalise, pre-tokenise, model, post process.]]',
 algorithms:'[[BPE frequency, WordPiece ##, SentencePiece raw text. ~~ BPE frequency, WordPiece ##, SentencePiece kachcha text.]]',
 train:'[[tokenizers library with a trainer. ~~ tokenizers library aur trainer.]]',
 use:'[[Pads get attention 0. ~~ Pad ka attention 0.]]'};
module.exports={mem,sheet:[['Tokenizers',[
 ['Stages','[[pipeline ~~ pipeline]]','=norm, pretok, model, post','pipeline','pipeline'],
 ['Algorithms','[[subwords ~~ subwords]]','=BPE, WordPiece, Unigram','algorithms','algorithms'],
 ['Training','[[custom ~~ apna]]','=train_from_iterator','train','train'],
 ['Encoding','[[fields ~~ fields]]','=ids, mask, offsets','use','use']]]],
mistakes:['[[Putting special tokens in the normalizer. ~~ Special tokens ko normalizer mein maanna.]]','[[Using a model with a different tokenizer. ~~ Alag tokenizer se model chalana.]]','[[Ignoring the attention mask with padding. ~~ Padding mein attention mask chhodna.]]']};
