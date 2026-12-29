const mem={
 choose:'[[Facts that change: RAG. Style and format: fine-tune. ~~ Badalte facts: RAG. Style aur format: fine-tune.]]',
 chunk:'[[Too big: blurry. Too small: no context. Overlap guards the border. ~~ Bahut bada: dhundhla. Bahut chhota: context gayab. Overlap seema bachata hai.]]',
 chain:'[[retriever first, then format_docs. ~~ pehle retriever, phir format_docs.]]'};
module.exports={mem,sheet:[['RAG',[
 ['Pipeline','[[build the index ~~ index banao]]','=load, split, embed, store','[[Then retrieve and generate. ~~ Phir retrieve aur generate.]]','rag'],
 ['Choose','[[RAG or tuning ~~ RAG ya tuning]]','=facts vs behaviour','choose','choose'],
 ['Chunks','[[fixed cut count ~~ tay kaat ki ginti]]','1+\\lceil (n-s)/(s-o)\\rceil','chunk','chunk'],
 ['Similarity','[[nearest text ~~ sabse paas text]]','\\dfrac{a\\cdot b}{\\lVert a\\rVert\\lVert b\\rVert}','[[1 means same direction. ~~ 1 matlab same disha.]]','embed'],
 ['Top k','[[how many chunks ~~ kitne chunks]]','=search_kwargs={"k": k}','[[Raise k for multi-source answers. ~~ Kai source wale jawab ke liye k badhao.]]','store'],
 ['Chain','[[context and question ~~ context aur sawaal]]','=retriever | format_docs','chain','chain']]]],
mistakes:['[[Thinking fine-tuning is the way to add fresh facts. ~~ Naye facts ke liye fine-tuning sochna.]]','[[Writing format_docs before the retriever. ~~ Retriever se pehle format_docs likhna.]]','[[Choosing chunk size for speed only. ~~ Chunk size sirf speed ke liye chunna.]]']};
