(()=>{
  sorter('d-which',[['RAG'],['Fine-tuning']],[
    ['A helpdesk must answer from a price list that changes weekly.','Helpdesk ko har hafte badalti price list se jawab dena hai.',0,'Update the store, not the model.','Store update karo, model nahi.'],
    ['Every reply must follow the firm style of writing letters.','Har jawab company ke letter style mein ho.',1,'Style is behaviour, learned by training.','Style behaviour hai, training se aata hai.'],
    ['A lawyer wants the paragraph each answer came from.','Vakeel ko har jawab ka source paragraph chahiye.',0,'Retrieved chunks can be shown.','Retrieved chunks dikha sakte hain.'],
    ['A small model must always output the same JSON shape for one narrow task.','Chhote model ko ek kaam ke liye hamesha same JSON shape deni hai.',1,'A consistent format is learned well by fine-tuning.','Format fine-tuning se achha seekhta hai.'],
    ['Answers must use yesterday\'s meeting notes.','Jawab kal ke meeting notes se ho.',0,'Fresh facts are retrieved.','Naye facts retrieve hote hain.']]);
  const T='Refunds are paid in seven days. Books are not refunded after use. Fees are refunded before the term starts.';
  calc('d-chunk',[['chunk_size',20,100,5,40],['chunk_overlap',0,19,1,10]],([s,o])=>{const C=[];for(let i=0;i<T.length;i+=s-o){C.push(T.slice(i,i+s));if(i+s>=T.length)break}return{head:['chunk','text'],rows:C.map((c,i)=>[i+1,c]),note:L(`${C.length} chunks from ${T.length} characters. This demo cuts at fixed positions.`,`${T.length} characters se ${C.length} chunks. Ye demo tay jagah par kaatta hai.`)}});
  const D=[['refund rule',[.9,.2]],['exam dates',[.2,.9]],['hostel fees',[.6,.6]]];
  calc('d-near',[['question x',0,1,.05,.8,2],['question y',0,1,.05,.3,2]],([x,y])=>{const c=v=>(x*v[0]+y*v[1])/(Math.hypot(x,y)*Math.hypot(...v)||1),R=D.map(([n,v])=>[n,c(v)]).sort((a,b)=>b[1]-a[1]);return{head:['chunk','cosine'],rows:R.map(([n,v])=>[n,fx(v,3)]),note:L(`With k=1 the retriever returns "${R[0][0]}".`,`k=1 par retriever "${R[0][0]}" lautata hai.`)}});
})();
