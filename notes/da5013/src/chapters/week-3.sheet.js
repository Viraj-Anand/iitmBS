const mem={
 choose:'[[Prompt first, then PEFT, then full tuning. ~~ Pehle prompt, phir PEFT, phir full tuning.]]',
 trainer:'[[Trainer plus TrainingArguments runs the loop. ~~ Trainer aur TrainingArguments loop chalate hain.]]',
 memory:'[[About 16 bytes per parameter in float32 with Adam. ~~ float32 aur Adam mein lagbhag 16 bytes per parameter.]]',
 metrics:'[[F1 when classes are uneven. ~~ Asamaan classes par F1.]]'};
module.exports={mem,sheet:[['Fine tuning',[
 ['Approach','[[data and budget ~~ data aur budget]]','=prompt, PEFT, full','choose','choose'],
 ['Trainer','[[loop ~~ loop]]','=trainer.train()','trainer','trainer'],
 ['Memory','[[Adam ~~ Adam]]','4\\times p\\times\\text{bytes}','memory','memory'],
 ['F1','[[score ~~ score]]','2PR/(P+R)','metrics','metrics']]]],
mistakes:['[[Forgetting optimiser memory. ~~ Optimiser memory bhoolna.]]','[[Reporting accuracy on very uneven classes. ~~ Bahut asamaan classes par accuracy.]]','[[Expecting an untrained head to work. ~~ Bina train head se kaam ki ummeed.]]']};
