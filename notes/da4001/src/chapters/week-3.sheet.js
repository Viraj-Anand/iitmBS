const mem={
 loop:'[[zero, forward, loss, backward, step. ~~ zero, forward, loss, backward, step.]]',
 logits:'[[CrossEntropyLoss eats logits, never softmax output. ~~ CrossEntropyLoss ko logits do, softmax output nahi.]]'};
module.exports={mem,sheet:[['Model and data',[
 ['Module','[[every model ~~ har model]]','=__init__ for layers, forward for computation','[[You must write forward. ~~ forward likhna zaroori.]]','module'],
 ['Dataset','[[custom data ~~ apna data]]','=__len__ and __getitem__','[[DataLoader batches them. ~~ DataLoader batch banata hai.]]','data'],
 ['Save','[[keep weights ~~ weights rakho]]','=torch.save(model.state_dict(), path)','[[Rebuild the class, then load. ~~ Class banao, phir load.]]','save']]],
 ['Training',[
 ['Loop','[[each batch ~~ har batch]]','=zero_grad, model(x), loss, backward, step','loop','loop'],
 ['Cross-entropy','[[multi-class ~~ multi-class]]','L=-\\ln\\dfrac{e^{z_y}}{\\sum_j e^{z_j}}','logits','loss'],
 ['Updates','[[accumulation ~~ accumulation]]','\\dfrac{N}{\\text{batch}\\times K}','[[Divide the loss by K. ~~ Loss ko K se bhaag do.]]','accum'],
 ['Evaluate','[[validation ~~ validation]]','=model.eval() and torch.no_grad()','[[Behaviour and memory. ~~ Behaviour aur memory.]]','modes']]]],
mistakes:['[[Putting softmax before CrossEntropyLoss. ~~ CrossEntropyLoss se pehle softmax lagana.]]','[[Forgetting zero_grad. ~~ zero_grad bhoolna.]]','[[Calling x.to("cuda") without assigning the result. ~~ x.to("cuda") ka result assign na karna.]]','[[Thinking eval stops gradient tracking. ~~ Ye sochna ki eval gradient tracking rokta hai.]]']};
