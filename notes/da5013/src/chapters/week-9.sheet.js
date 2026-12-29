const mem={
 conv:'[[floor((W - k + 2p) / s) + 1. ~~ floor((W - k + 2p) / s) + 1.]]',
 params:'[[Standard k k in out; separable k k in + in out. ~~ Standard k k in out; separable k k in + in out.]]',
 arch:'[[ResNet skips; VGG stacks 3 by 3. ~~ ResNet skip; VGG 3x3 stack.]]',
 attention:'[[CBAM: what, then where. ~~ CBAM: kya, phir kahan.]]',
 vit:'[[Patches become tokens. ~~ Patches tokens bante hain.]]',
 loop:'[[zero_grad, train and eval modes, raw logits. ~~ zero_grad, train-eval mode, kachche logits.]]'};
module.exports={mem,sheet:[['Vision',[
 ['Size','[[convolution ~~ convolution]]','\\lfloor(W-k+2p)/s\\rfloor+1','conv','conv'],
 ['Weights','[[standard, separable ~~ standard, separable]]','k^2C_{in}C_{out},\\ k^2C_{in}+C_{in}C_{out}','params','params'],
 ['Networks','[[history ~~ itihaas]]','=AlexNet, VGG, ResNet, DenseNet','arch','arch'],
 ['CBAM','[[attention ~~ attention]]','=channel then spatial','attention','attention'],
 ['ViT','[[tokens ~~ tokens]]','(W/P)^2+1','vit','vit'],
 ['Loop','[[bugs ~~ bugs]]','=zero_grad, eval','loop','loop']]]],
mistakes:['[[Forgetting zero_grad. ~~ zero_grad bhoolna.]]','[[Applying softmax before CrossEntropyLoss. ~~ CrossEntropyLoss se pehle softmax.]]','[[Multiplying depthwise by output channels. ~~ Depthwise ko output channels se guna.]]']};
