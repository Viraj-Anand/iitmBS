const r2=v=>Math.round(v*100)/100;
module.exports=({group,num,mcq,multiq,mc})=>{
mc('forward','[[Which method of an nn.Module subclass defines the computation on the input? ~~ nn.Module subclass ka kaunsa method input par computation batata hai?]]',[
 ['forward',1,'Right.'],['backward',0,'Autograd builds the backward pass for you.'],['step',0,'step belongs to the optimizer.'],['train',0,'train only switches the mode.']],
 '[[The pass from input to output. ~~ Input se output tak ka raasta.]]','[[forward is what runs when you call model(x). ~~ model(x) call karne par forward chalta hai.]]');
mc('dataset','[[Which two methods must a custom map style Dataset provide? ~~ Custom Dataset ko kaunse do methods dene padte hain?]]',[
 ['__len__ and __getitem__',1,'Right.'],['__init__ and __iter__',0,'__iter__ is for iterable style datasets.'],['forward and backward',0,'Those belong to models.'],['fit and transform',0,'That is Scikit-learn.']],
 '[[Size and lookup. ~~ Size aur lookup.]]','[[The DataLoader asks for the length and then for items by index. ~~ DataLoader pehle length poochta hai, phir index se items.]]');
mc('loop','[[optimizer.zero_grad() is removed from the loop. What happens? ~~ Loop se optimizer.zero_grad() hata diya. Kya hoga?]]',[
 ['[[gradients of all batches so far keep adding up ~~ ab tak ke saare batches ke gradients judte rahenge]]',1,'Right. backward adds into the grad buffers.'],['[[the weights are not updated ~~ weights update nahi honge]]',0,'step still runs.'],['[[PyTorch raises an error ~~ PyTorch error dega]]',0,'It runs silently, which is why the bug is easy to miss.'],['[[nothing changes ~~ kuch nahi badlega]]',0,'The update size becomes wrong.']],
 '[[backward adds, it does not replace. ~~ backward jodta hai, badalta nahi.]]','[[This is also what makes accumulation possible. ~~ Isi se accumulation bhi mumkin hai.]]');
mc('modes','[[You want no gradient tracking during validation. Which one does that? ~~ Validation ke waqt gradient tracking band karni hai. Kya karega?]]',[
 ['with torch.no_grad():',1,'Right.'],['model.eval()',0,'eval changes dropout and batch norm, not gradient tracking.'],['optimizer.zero_grad()',0,'It only clears stored gradients.'],['model.train()',0,'That is training mode.']],
 '[[Mode and tracking are separate. ~~ Mode aur tracking alag cheezein hain.]]','[[Use both: eval for behaviour, no_grad for memory. ~~ Dono lagao: behaviour ke liye eval, memory ke liye no_grad.]]');
group('[[Loss and loop ~~ Loss aur loop]]');
num('Cross-entropy from logits','loss',[[2,1,0],[1,3,0],[0,0,2]],(a,b,c)=>{const p=Math.exp(a)/(Math.exp(a)+Math.exp(b)+Math.exp(c)),v=r2(-Math.log(p));return{
 q:`<p>[[The logits of one sample are ${a}, ${b}, ${c} and the true class is the first. What does CrossEntropyLoss give? Two decimals. ~~ Ek sample ke logits ${a}, ${b}, ${c}, sahi class pehli. CrossEntropyLoss kya dega? Do decimal.]]</p>`,a:v,
 w:[[r2(p),'[[That is the probability. Take minus ln. ~~ Ye probability hai. Minus ln lo.]]']],h:'[[Softmax first, then minus ln. ~~ Pehle softmax, phir minus ln.]]',s:`<p>p = ${r2(p)}, loss = ${v}.</p>`}});
num('Accumulation steps','accum',[[1000,10,4],[960,8,4],[2000,20,5]],(n,b,k)=>({q:`<p>[[${n} samples, batch size ${b}, accumulation over ${k} batches. How many optimizer updates happen in one epoch? ~~ ${n} samples, batch size ${b}, ${k} batches ka accumulation. Ek epoch mein kitne optimizer updates?]]</p>`,a:n/b/k,
 w:[[n/b,'[[That is the number of batches. One update needs several batches. ~~ Ye batches ki ginti hai. Ek update ko kai batches chahiye.]]']],h:'[[Batches first, then divide by the accumulation steps. ~~ Pehle batches, phir accumulation steps se bhaag.]]',s:`<p>${n} / ${b} = ${n/b} batches, / ${k} = ${n/b/k}.</p>`}));
multiq('Loss inputs','loss','[[Which are true? ~~ Kya sahi hai?]]',[
 ['[[CrossEntropyLoss takes raw logits ~~ CrossEntropyLoss raw logits leta hai]]',1],['[[BCELoss needs values between 0 and 1 ~~ BCELoss ko 0 se 1 ke beech values chahiye]]',1],['[[Add a softmax layer before CrossEntropyLoss ~~ CrossEntropyLoss se pehle softmax layer lagao]]',0],['[[BCEWithLogitsLoss applies the sigmoid itself ~~ BCEWithLogitsLoss sigmoid khud lagata hai]]',1]],
 '[[The names tell you what is inside. ~~ Naam batate hain andar kya hai.]]','[[WithLogits and CrossEntropy include the squashing step. ~~ WithLogits aur CrossEntropy mein squashing shamil hai.]]');
multiq('Stopping gradients','modes','[[Which of these stop gradients being tracked for the model parameters? ~~ Model parameters ke gradients tracking kisse rukti hai?]]',[
 ['torch.no_grad()',1],['[[setting requires_grad=False on the parameters ~~ parameters par requires_grad=False]]',1],['model.eval()',0],['optimizer.zero_grad()',0]],
 '[[Only two of them touch autograd. ~~ Sirf do autograd ko chhoote hain.]]','[[eval and zero_grad do different jobs. ~~ eval aur zero_grad ka kaam alag hai.]]');
mcq('Device','gpu','[[What does x = x.to("cuda") do? ~~ x = x.to("cuda") kya karta hai?]]',[
 ['[[moves the tensor to the GPU ~~ tensor ko GPU par le jaata hai]]',1,'Right.'],['[[turns on mixed precision ~~ mixed precision chalu karta hai]]',0,'That is torch.autocast.'],['[[changes the data type to integer ~~ data type integer karta hai]]',0,'The type stays the same.'],['[[saves the tensor to disk ~~ tensor disk par save karta hai]]',0,'That is torch.save.']],
 '[[cuda is the GPU. ~~ cuda matlab GPU.]]','[[to returns the tensor on the named device. ~~ to us device par tensor lautata hai.]]');
};
