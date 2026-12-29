const mem={
 why:'[[RAG for changing facts, tuning for behaviour. ~~ Badalte facts ko RAG, bartaav ko tuning.]]',
 retrieve:'[[Two encoders, dot product. ~~ Do encoders, dot product.]]',
 pipeline:'[[Chunk, index, retrieve, generate. ~~ Chunk, index, retrieve, generate.]]',
 apps:'[[Check retrieval and faithfulness. ~~ Retrieval aur wafadari dono jaancho.]]'};
module.exports={mem,sheet:[['RAG',[
 ['When','[[fresh facts ~~ naye facts]]','=retrieve then generate','why','why'],
 ['DPR','[[dense ~~ dense]]','s=q\\cdot p','retrieve','retrieve'],
 ['Pipeline','[[steps ~~ steps]]','=chunk, index, top k','pipeline','pipeline'],
 ['Quality','[[evaluate ~~ evaluate]]','\\text{recall@}k','apps','apps']]]],
mistakes:['[[Thinking RAG changes the model weights. ~~ RAG se weights badalna sochna.]]','[[Embedding all passages at question time. ~~ Saare passages sawaal ke waqt embed karna.]]','[[Judging only the generator. ~~ Sirf generator jaanchna.]]']};
