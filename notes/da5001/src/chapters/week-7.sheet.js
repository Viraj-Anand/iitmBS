const mem={
 stream:'[[Batch: complete and fixed. Stream: still arriving. ~~ Batch: poora aur ruka. Stream: aa raha.]]',
 pubsub:'[[Each subscription gets all; subscribers of one subscription share. ~~ Har subscription ko sab; ek subscription ke subscribers baantte hain.]]',
 delivery:'[[Pull: you ask. Push: it calls you. Ack or it returns. ~~ Pull: tum maango. Push: wo call kare. Ack nahi to dobara.]]',
 practice:'[[Replay, checkpoint, idempotent, scale dynamically. ~~ Replay, checkpoint, idempotent, dynamic scale.]]'};
module.exports={mem,sheet:[['Streaming',[
 ['Stream or batch','[[freshness ~~ taazgi]]','=complete data or arriving data','stream','stream'],
 ['Pub/Sub','[[fan out ~~ fan out]]','\\text{deliveries}=m\\times s','pubsub','pubsub'],
 ['Delivery','[[rate control ~~ raftaar control]]','=push or pull, then ack','delivery','delivery'],
 ['Practice','[[reliability ~~ bharosa]]','=replay store, checkpoints','practice','practice'],
 ['Beam','[[one model ~~ ek model]]','=same pipeline for batch and stream','[[Dataflow runs it. ~~ Dataflow chalata hai.]]','beam']]]],
mistakes:['[[Splitting messages between two subscriptions. Each gets all. ~~ Do subscriptions mein messages baant dena. Har ek ko sab milte hain.]]','[[Assuming a stream is ever complete. ~~ Stream ko kabhi poora maan lena.]]','[[Ignoring redelivery. ~~ Redelivery ignore karna.]]']};
