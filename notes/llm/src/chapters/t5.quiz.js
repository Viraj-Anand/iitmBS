const F=require('./t5.js');
module.exports=({group,num,mcq,multiq,mc,multi,nm,r})=>{
group('Compute');
num('Cells of the mask','prefix',[[10,2],[8,4],[32,2]],(T,k)=>({
 q:`<p>A text has ${T} tokens, the first ${k} of them are a prefix. How many cells of the attention table are allowed?</p>`,a:F.tfCells(T,k),tol:.4,
 w:[[T*(T+1)/2,'That is the causal mask without the prefix.'],[T*(T+1)/2+k*k,'Only the cells above the diagonal of the block are new.'],[T*T,'That would be the mask of BERT.']],
 h:'Causal mask plus the upper half of the block.',s:`<p>$${T}\\cdot${T+1}/2+${k}\\cdot${k-1}/2=${F.tfCells(T,k)}$.</p>`}));
num('Rate of a small task','rates',[[[2e6,2e5,5e4],1e6],[[3e6,4e5,1e5],5e5],[[1e6,1e5,5e4],2e5]],(E,K)=>{const R=F.tfRates(E,K,1),c=E.map(e=>Math.min(e,K)),s=c.reduce((a,b)=>a+b,0),t=E.reduce((a,b)=>a+b,0);return{
 q:`<p>Three tasks have ${E.join(', ')} examples. The limit is $K=${K}$. What is the rate of the third one?</p>`,a:R[2],tol:.0011,
 w:[[E[2]/t,'The first task must be capped before you add.'],[E[2]/K,'Divide by the sum of all capped sizes.'],[1/3,'Equal rates come only with a very high temperature.']],
 h:'Cap each size, then divide by the sum.',s:`<p>Capped sizes: ${c.join(', ')}, together ${s}. $${c[2]}/${s}=${r(R[2],3)}$.</p>`}});
num('Steps with one layer more','unfreeze',[[18,12],[17,16],[18,24]],(p,L)=>({
 q:`<p>Fine-tuning takes $2^{${p}}$ steps. The model has ${L} layers in each half, and one more is released at equal intervals. After how many steps does the next one follow?</p>`,a:2**p/L,tol:1.1,
 w:[[2**p/(2*L),'One layer of the encoder and one of the decoder are released together.'],[2**p,'That is the whole training.']],
 h:'Steps divided by layers.',s:`<p>$2^{${p}}/${L}=${Math.round(2**p/L)}$.</p>`}));
group('Understand');
multiq('A valid target','rules','"The sun rises in the east" becomes "The &lt;X&gt; rises &lt;Y&gt; east". Which targets are correct?',[
 ['&lt;X&gt; sun &lt;Y&gt; in the &lt;Z&gt;',1],['&lt;A&gt; sun &lt;B&gt; in the &lt;C&gt;, if the input also uses A and B',1],['&lt;X&gt; sun &lt;X&gt; in the &lt;Z&gt;',0],['&lt;Y&gt; in the &lt;X&gt; sun &lt;Z&gt;',0],['&lt;X&gt; sun &lt;Y&gt; in the',0]],
 'Unique marks, original order, one mark at the end.','The names of the sentinels are arbitrary, but they must be the same on both sides.');
mcq('A new task','same','T5 is to sort letters into "bill", "order" and "complaint". What has to be changed in the model?',[
 ['Nothing. The labels are ordinary words of the output',1,'Right. Only examples are needed.'],['A new layer with three outputs on top of the decoder',0,'That is what BERT needs.'],['Three new tokens in the vocabulary',0,'The words can already be written.'],['The mask of the encoder',0,'It has nothing to do with the task.']],
 'What does T5 always return?','If it writes something else than the three words, count it as a mistake.');
mcq('A number as an answer','same','How does T5 give the similarity 3.8?',[
 ['It writes the characters 3.8 token by token',1,'Right. There is no output for numbers.'],['With a separate output for numbers next to the words',0,'Exactly this was abolished.'],['It chooses one of five classes',0,'It writes text.'],['It cannot do it',0,'It can.']],
 'What form does each output have?','For training, the scores were rounded so that only a few different texts occur.');
mcq('Equal in weights','fair','An encoder-decoder with 12 + 12 layers and a decoder with 24 layers have about the same number of weights. What about the work?',[
 ['The decoder needs about twice as much',1,'Right. Every token goes through 24 layers instead of 12.'],['The same',0,'Then the input would also have to pass through 24 layers in both.'],['The encoder-decoder needs twice as much',0,'Each token passes through only one of its halves.'],['It cannot be said',0,'Follow a single token.']],
 'Through how many layers does a token of the input go?','The two can be equal in weights or in work, not in both.');
mcq('Shared weights','fair','Encoder and decoder use the same weights. What did the comparison show?',[
 ['Half the weights, hardly any loss',1,'Right. 82.8 instead of 83.3.'],['It no longer works at all',0,'It works well.'],['The work is halved as well',0,'Each layer is still computed in both halves.'],['It became better than the original',0,'Slightly worse.']],
 'What gets smaller, and what stays?','Half the layers saved as many weights and cost much more quality.');
mcq('Clean or large','data','Eight times as much text without cleaning: what happened?',[
 ['All tests got worse',1,'Right. Menus and spam teach nothing useful.'],['All tests got better',0,'More was not better here.'],['Only the training took longer',0,'The number of steps was the same.'],['The model learned more languages',0,'The language had been filtered.']],
 'Is a page full of menu words a good teacher?','The number of steps was fixed, so bad text took the place of good text.');
mcq('Signs of memorising','repeat','The loss on the training text falls very low, the test results get worse. The text was read 1000 times. What is going on?',[
 ['The model memorises instead of learning rules',1,'Right. It knows the text and not the language.'],['The learning rate is too low for a set of this size',0,'Then the training loss would still be high.'],['The model is too small',0,'A model that is too small could not memorise.'],['Everything is fine',0,'The tests say something else.']],
 'What does a gap between training and test mean?','More different text is the best remedy.');
mcq('Which way?','then','Which plans came out about equally well at the end?',[
 ['Pre-training then fine-tuning, and a mixture then fine-tuning',1,'Right. The second phase for the one task was decisive.'],['Only the mixture, and pre-training then fine-tuning',0,'Only the mixture was worse.'],['No pre-training, and pre-training',0,'Without it, 17 points are missing.'],['Only fine-tuning, and only the mixture',0,'Both are weaker.']],
 'What do the two good plans have in common?','The last phase adapts the model to exactly one task.');
group('Real situations');
mcq('Old knowledge','closed','A quiz app lets a T5 without any source answer questions. Players complain about wrong ministers. What is the best remedy?',[
 ['Give the model a current text with each question',1,'Right. Then it reads instead of remembering.'],['Lower the temperature',0,'Then it says the outdated name even more reliably.'],['Hide more spans in pre-training so that it learns more facts',0,'It helps with facts, but they still grow old.'],['Twice as many weights',0,'They would store the same old state.']],
 'How old is the knowledge in the weights?','Facts that change belong in the input.');
mcq('Smaller for the phone','images','An app paints pictures from descriptions on a phone. The text model needs most of the memory. Advertisements with written slogans are the main use. What do you do?',[
 ['Test a small text model especially on writing in pictures',1,'Right. Exactly this suffered most in the study.'],['Take the small one at once, pictures look equally good',0,'Pictures do, slogans do not.'],['Leave out the text model',0,'Then the painter does not know what to paint.'],['Make the painter larger',0,'It does not replace the understanding of the text.']],
 'What got worse in the small text model?','A good average can hide the one ability you need.');
mcq('One mixed value','rates','Your model for six tasks improves on average by 2 points. The small task "allergy warnings" fell by 9. What now?',[
 ['Look at each task separately and raise the share of this one',1,'Right. For example with a lower limit K or a higher temperature.'],['Publish it, the average counts and eight tasks have become better',0,'The most important task may be the smallest.'],['Remove the small task',0,'Then the model does not learn it at all.'],['Raise the limit K',0,'Then the large tasks get even more.']],
 'What does an average hide?','In addition, warnings should have a check outside the model.');
mc('label','T5 is trained for the mood of texts. The labels are 1 and 0. What must be done?',[
 ['Give the labels as text, for example "positive" or simply "1"',1,'Right. Both are ordinary output texts.'],['Add a layer with two outputs',0,'T5 has no special layers for tasks.'],['Add 0 and 1 to the vocabulary and train the new vectors first',0,'They are already in it.']],
 'What form do all outputs have?','Words often work a little better because they carry a meaning.');
mc('target','Input: "I like &lt;X&gt; in my &lt;Y&gt;." Original: "I like fresh milk in my coffee." What is the target?',[
 ['&lt;X&gt; fresh milk &lt;Y&gt; coffee &lt;Z&gt;',1,'Right. With a closing sentinel.'],['fresh milk coffee',0,'Without marks, nobody knows where one span ends.'],['I like fresh milk in my coffee.',0,'That is how BART does it.'],['&lt;X&gt; coffee &lt;Y&gt; fresh milk &lt;Z&gt;',0,'The order is wrong.']],
 'Mark, span, mark, span, mark.','Four words of content, not seven.');
nm('tokens',[[7,9,19],[6,10,18],[8,9,20]],(a,b,s)=>({
 q:`<p>A step reads $2^{${a}}$ texts of $2^{${b}}$ tokens, and there are $2^{${s}}$ steps. How many billion tokens is that?</p>`,a:2**(a+b+s)/1e9,tol:.2,
 w:[[2**(a+b)/1e9,'That is one step.'],[2**(b+s)/1e9,'Each step reads many texts.']],h:'Add the exponents.',s:`<p>$2^{${a}+${b}+${s}}=2^{${a+b+s}}$, about ${r(2**(a+b+s)/1e9,1)} billion.</p>`}));
nm('cells',[[6,3],[5,2],[7,4]],(T,k)=>({
 q:`<p>$T=${T}$ tokens, prefix of $k=${k}$. How many cells are allowed?</p>`,a:F.tfCells(T,k),tol:.4,
 w:[[T*(T+1)/2,'The prefix adds some more.'],[T*(T+1)/2+k*(k+1)/2,'The diagonal has already been counted.']],h:'Use the formula with $k(k-1)/2$.',s:`<p>$${T*(T+1)/2}+${k*(k-1)/2}=${F.tfCells(T,k)}$.</p>`}));
nm('share',[[220],[770],[60]],P=>({
 q:`<p>An encoder-decoder has ${P} million weights, half in each part. How many million remain if both halves share their weights?</p>`,a:P/2,tol:.4,
 w:[[P,'Sharing stores each weight only once.'],[P/4,'Only two halves share.']],h:'One copy instead of two.',s:`<p>$${P}/2=${P/2}$ million. (The cross-attention of the decoder has no partner, so in reality a little more remains.)</p>`}));
nm('repeats',[[35,30],[35,28],[34,27]],(t,d)=>({
 q:`<p>A model is to read $2^{${t}}$ tokens, but you only have $2^{${d}}$. How often is the text read?</p>`,a:2**(t-d),tol:.4,
 w:[[t-d,'That is the exponent.'],[t/d,'Powers are divided by subtracting the exponents.']],h:'Subtract the exponents.',s:`<p>$2^{${t}-${d}}=2^{${t-d}}=${2**(t-d)}$ times.${2**(t-d)>=256?' That is in the range where memorising showed.':''}</p>`}));
nm('small',[[768,32],[1024,64],[768,128]],(d,a)=>({
 q:`<p>How many weights does an adapter have for the width ${d} and the small width ${a}, without biases?</p>`,a:2*d*a,tol:.6,
 w:[[d*a,'It goes down and up again.'],[2*d*d,'The small width belongs in the product.']],h:'Two tables.',s:`<p>$2\\cdot${d}\\cdot${a}=${2*d*a}$.</p>`}));
nm('rate',[[[9e5,1e5],3e5],[[8e5,2e5],3e5],[[5e6,5e5],1e6]],(E,K)=>{const c=E.map(e=>Math.min(e,K));return{
 q:`<p>Two tasks have ${E.join(' and ')} examples, and $K=${K}$. What share does the second one get?</p>`,a:c[1]/(c[0]+c[1]),tol:.006,
 w:[[E[1]/(E[0]+E[1]),'Cap the first task at K.'],[c[1]/c[0],'Divide by the sum.']],h:'Cap, add, divide.',s:`<p>$${c[1]}/${c[0]+c[1]}=${r(c[1]/(c[0]+c[1]),3)}$.</p>`}});
mc('knows','T5 with 11 billion weights answers 50 per cent of the quiz questions, the one with 220 million 29 per cent. What follows?',[
 ['More weights store more facts, but not reliably',1,'Right. Half of the answers were still wrong.'],['The large one looked things up in the text it was trained on',0,'It had no source.'],['Knowledge does not depend on the size',0,'It clearly does.']],
 'Where can the facts be if there is no text?','Therefore important systems give the model sources to read.');
mc('first','"What did you take from the T5 paper for your own work?" Which beginning is strongest?',[
 ['"Change one thing at a time from a fixed starting point, and first try data and size, because the small tricks hardly differed."',1,'Right. A method and a priority.'],['"That T5 is the best model."',0,'It was, for a short time.'],['"That everything is text."',0,'True, but what follows from it?'],['"That you need 11 billion weights."',0,'Most experiments were done with 220 million.']],
 'What can you use tomorrow?','You could add how you noticed in a project of your own that two changes at once cannot be separated.');
// worked problems: the same kind with a twist
const pz=(q,a,w,h,s,tol)=>({q:`<p>${q}</p>`,a,w,h,s:`<p>${s}</p>`,...(tol?{tol}:{})});
mc('p_spans2','“we met in the old town by chance”. “the old” and “chance” are hidden. What is the target?',[['we met in ⟨X⟩ town by ⟨Y⟩',0,'That is the input.'],['⟨X⟩ the old ⟨Y⟩ chance ⟨Z⟩',1,'Only the missing parts, each after its sentinel.'],['we met in the old town by chance',0,'BART would write the whole text.'],['the old chance',0,'Without sentinels nobody knows what belongs where.']],'Only the missing parts are written.','Sentinel, missing words, next sentinel, missing words, last sentinel.');
nm('p_prefix2',[[10,4],[64,8],[20,20]],(t,p)=>pz(`A sequence of $${t}$ tokens has a prefix of $${p}$ tokens. How many cells of the prefix mask are open?`,t*(t+1)/2+p*(p-1)/2,[[t*(t+1)/2,'That is the causal mask alone.'],[t*(t+1)/2+p*p,'The lower half of the corner was open already.']],'Causal cells, plus the upper half of the corner.',`$\\tfrac{${t}\\cdot${t+1}}2+\\tfrac{${p}\\cdot${p-1}}2=${t*(t+1)/2+p*(p-1)/2}$`,.5));
multi('p_goals','What did the large comparison of T5 find?',[['Learning to repair text works better than only continuing it.',1,''],['Eight times as much text without cleaning gave better results.',0,'It was worse than the clean, smaller set.'],['Encoder and decoder together were a strong choice.',1,''],['Repeating a small set very often does harm.',1,'The model learns it by heart.'],['The exact share of hidden words decides everything.',0,'It hardly mattered.']],'What mattered, and what did not?','Gap tasks, an encoder with a decoder, and clean text helped. The share of hidden words hardly mattered.');
nm('p_mixing',[[9,1,2],[16,4,2],[27,1,3]],(a,b,t)=>{const x=a**(1/t),y=b**(1/t);return pz(`Two tasks have sizes in the ratio $${a}:${b}$. They are mixed with temperature $${t}$. How often is the smaller one drawn, as a share?`,y/(x+y),[[b/(a+b),'That is temperature 1.'],[.5,'That would need a very large temperature.'],[b**t/(a**t+b**t),'Take the root, not the power.']],'Raise the sizes to the power 1/T.',`$${r(x)}:${r(y)}$, so $\\dfrac{${r(y)}}{${r(x+y)}}=${r(y/(x+y))}$.`)});
nm('p_regress',[[0,2,.1],[0,1,.25],[1,10,.5]],(a,b,s)=>pz(`A score lies between $${a}$ and $${b}$ and is rounded to steps of $${s}$. How many different texts can T5 write as a valid answer?`,Math.round((b-a)/s)+1,[[Math.round((b-a)/s),'Count both ends.']],'Number of steps plus one.',`$\\dfrac{${b}-${a}}{${s}}+1=${Math.round((b-a)/s)+1}$`,.4));
nm('p_adapt',[[512,32,6],[1024,16,24],[768,128,12]],(d,k,n)=>pz(`Each of $${n}$ layers gets one adapter with inner width $${k}$. The model has width $${d}$. How many weights do the adapters have in total, without bias?`,2*d*k*n,[[d*k*n,'An adapter goes down and up again.'],[2*d*k,'That is one layer.']],'Down and up, times the layers.',`$2\\cdot${d}\\cdot${k}\\cdot${n}=${2*d*k*n}$`,.5));
};
