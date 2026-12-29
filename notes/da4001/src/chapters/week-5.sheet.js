const mem={
 pad:'[[padding=True: to the longest. Mask: 1 real, 0 padding. ~~ padding=True: sabse lambe tak. Mask: 1 asli, 0 padding.]]',
 ds:'[[map, select, filter return new datasets. ~~ map, select, filter naye dataset lautate hain.]]',
 steps:'[[Batches, then divide by accumulation, then times epochs. ~~ Batches, phir accumulation se bhaag, phir epochs se guna.]]',
 temp:'[[Low T: sharp. High T: random. ~~ Kam T: nukila. Zyada T: random.]]'};
module.exports={mem,sheet:[['Data',[
 ['Tokenize','[[text to ids ~~ text se ids]]','=tok(texts, padding=True, truncation=True)','pad','tokenizer'],
 ['Map','[[new column ~~ naya column]]','=ds = ds.map(fn_returning_dict)','ds','datasets'],
 ['Select','[[rows by index ~~ index se rows]]','=ds.select(range(start, stop, step))','ds','datasets'],
 ['Stack','[[same schema ~~ same schema]]','=concatenate_datasets([a, b])','[[Rename first if needed. ~~ Zaroorat ho to pehle rename.]]','datasets']]],
 ['Models',[
 ['Pipeline','[[quick inference ~~ tez inference]]','=list of {label, score}','[[One per input. ~~ Har input ka ek.]]','pipeline'],
 ['Steps','[[training length ~~ training ki lambai]]','\\lceil N/(bG)\\rceil/a\\times E','steps','trainer'],
 ['LoRA','[[few trainable weights ~~ kam trainable weights]]','=target_modules names the layers','[[No match, no adapter. ~~ Match nahi to adapter nahi.]]','lora'],
 ['Temperature','[[randomness ~~ randomness]]','p_i\\propto e^{z_i/T}','temp','generate']]]],
mistakes:['[[Forgetting to keep the dataset that map returns. ~~ map ka lautaya dataset na rakhna.]]','[[Counting the stop value of range. ~~ range ki stop value ginna.]]','[[Changing temperature with do_sample=False and expecting an effect. ~~ do_sample=False par temperature badalkar asar ki umeed.]]']};
