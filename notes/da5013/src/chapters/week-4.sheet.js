const mem={
 collator:'[[mlm=False for causal, True for masked. ~~ Causal ko mlm=False, masked ko True.]]',
 steps:'[[Samples over batch; divide again by accumulation. ~~ Samples bataa batch; phir accumulation se bhaag.]]',
 efficient:'[[Smaller batch, accumulate, 16 bit, checkpoint. ~~ Chhota batch, accumulate, 16 bit, checkpoint.]]',
 peft:'[[Adapters only on target modules. ~~ Adapter sirf target modules par.]]',
 instruct:'[[Tune on prompt and completion pairs. ~~ Prompt-completion jodiyon par tune.]]'};
module.exports={mem,sheet:[['Training',[
 ['Collator','[[labels ~~ labels]]','=mlm False or True','collator','collator'],
 ['Updates','[[per epoch ~~ har epoch]]','N/(B\\cdot a)','steps','steps'],
 ['Memory','[[savers ~~ bachat]]','=accumulate, fp16, checkpoint','efficient','efficient'],
 ['LoRA','[[PEFT ~~ PEFT]]','=LoraConfig(target_modules)','peft','peft'],
 ['Instruction','[[behaviour ~~ bartaav]]','=prompt, completion','instruct','instruct']]]],
mistakes:['[[Using mlm=True for GPT style training. ~~ GPT jaisi training mein mlm=True.]]','[[Counting accumulation steps as extra data. ~~ Accumulation ko extra data maanna.]]','[[Leaving target_modules unmatched and expecting LoRA. ~~ target_modules match na ho aur LoRA ki ummeed.]]']};
