const mem={
 kafka:'[[Order holds inside a partition; the key picks the partition. ~~ Kram partition ke andar; key partition chunti hai.]]',
 replicas:'[[acks all: safe and slower. ~~ acks all: safe par dheema.]]',
 groups:'[[One partition, one consumer per group. ~~ Ek partition, group mein ek consumer.]]',
 structured:'[[readStream against read. ~~ readStream banaam read.]]',
 exactly:'[[Checkpoint replays; side effects repeat. ~~ Checkpoint replay karta hai; side effect dohraate hain.]]',
 watermark:'[[Latest event time minus lateness. ~~ Sabse naya event time minus lateness.]]',
 design:'[[Copy to Kafka, aggregate with streaming, leave the source alone. ~~ Kafka mein copy, streaming se aggregate, source ko mat chhedo.]]'};
module.exports={mem,sheet:[['Kafka',[
 ['Partition','[[ordering ~~ kram]]','=hash(key) mod partitions','kafka','kafka'],
 ['Replication','[[durability ~~ tikau]]','=leader, followers, acks','replicas','replicas'],
 ['Group','[[parallel reading ~~ parallel reading]]','\\text{idle}=\\max(0,c-p)','groups','groups'],
 ['Speed','[[slow pipeline ~~ dheema pipeline]]','=more memory, more brokers','[[Find the bottleneck. ~~ Rukawat dhoondo.]]','speed']]],
 ['Structured Streaming',[
 ['Code','[[stream or batch ~~ stream ya batch]]','=readStream, writeStream','structured','structured'],
 ['Recovery','[[after failure ~~ fail ke baad]]','=restart from checkpointed offsets','exactly','exactly'],
 ['Watermark','[[late data ~~ der wala data]]','w=t_{\\max}-d','watermark','watermark'],
 ['Design','[[live view ~~ live view]]','=CDC or copy to Kafka, then Spark','design','design']]]],
mistakes:['[[Adding consumers beyond the number of partitions for speed. ~~ Speed ke liye partitions se zyada consumers.]]','[[Believing checkpoints stop a printed line from repeating. ~~ Ye maanna ki checkpoint print dohraane se rokta hai.]]','[[Forgetting checkpointLocation in a streaming write. ~~ Streaming write mein checkpointLocation bhoolna.]]']};
