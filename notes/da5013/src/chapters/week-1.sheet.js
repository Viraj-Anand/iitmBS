const mem={
 hf:'[[AutoModelFor... adds the task head. ~~ AutoModelFor... task head jodta hai.]]',
 datasets:'[[Arrow on disk; streaming for huge data. ~~ Disk par Arrow; bade data ko streaming.]]',
 params:'[[Embeddings V d; Q K V 3 d squared per layer. ~~ Embeddings V d; Q K V har layer 3 d square.]]'};
module.exports={mem,sheet:[['Basics',[
 ['Libraries','[[ecosystem ~~ ecosystem]]','=datasets, tokenizers, transformers','hf','hf'],
 ['Loading','[[data ~~ data]]','=load_dataset, streaming, map','datasets','datasets'],
 ['Embeddings','[[size ~~ size]]','V\\cdot d','params','params'],
 ['Attention','[[per layer ~~ har layer]]','3d^2+d^2','params','params']]]],
mistakes:['[[Calling len on a streaming dataset. ~~ Streaming dataset par len.]]','[[Multiplying Q K V by the number of heads. ~~ Q K V ko heads se guna.]]','[[Using AutoModel and expecting class logits. ~~ AutoModel se class logits ki ummeed.]]']};
