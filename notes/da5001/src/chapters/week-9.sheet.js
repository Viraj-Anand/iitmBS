const mem={
 distributed:'[[Same model, different data, average the gradients. ~~ Same model, alag data, gradient average.]]',
 mllib:'[[fit learns, transform applies. ~~ fit seekhta, transform lagata.]]'};
module.exports={mem,sheet:[['ML at scale',[
 ['Data parallel','[[large data ~~ bada data]]','g=\\tfrac1N\\sum g_i','distributed','distributed'],
 ['Speed up','[[limit of scaling ~~ scaling ki seema]]','1/(s+(1-s)/N)','[[Serial part limits. ~~ Serial hissa rokta hai.]]','distributed'],
 ['MLlib','[[Spark ML ~~ Spark ML]]','=Pipeline(stages).fit, transform','mllib','mllib'],
 ['MLOps','[[after release ~~ release ke baad]]','=version, monitor, retrain','[[Same feature code. ~~ Same feature code.]]','mlops']]]],
mistakes:['[[Expecting speed to grow in step with workers. ~~ Workers ke saath speed usi anupaat mein badhne ki umeed.]]','[[Passing separate columns instead of a features vector. ~~ Features vector ke bajaye alag columns dena.]]','[[Writing feature code twice. ~~ Feature code do baar likhna.]]']};
