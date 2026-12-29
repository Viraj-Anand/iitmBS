const mem={
 udf:'[[Scalar: row by row. Iterator: batches, with set up done once. ~~ Scalar: row row. Iterator: batches, setup ek baar.]]',
 load:'[[Load before the loop. ~~ Loop se pehle load.]]',
 latency:'[[Compress the good model only as much as needed. ~~ Acche model ko utna hi compress karo.]]',
 edge:'[[Milliseconds: run next to the data. ~~ Milliseconds: data ke paas chalao.]]'};
module.exports={mem,sheet:[['Deep learning at scale',[
 ['UDF','[[model in Spark ~~ Spark mein model]]','=scalar, pandas, iterator of Series','udf','udf'],
 ['Load once','[[inference speed ~~ inference speed]]','(\\text{batches}-1)\\,t_{\\text{load}}','load','load'],
 ['Latency','[[time budget ~~ time budget]]','=prune, quantise, distil','latency','latency'],
 ['Edge','[[near the sensor ~~ sensor ke paas]]','=small model on device','edge','edge'],
 ['Vision','[[architectures ~~ architectures]]','=ResNet, U-Net, YOLO, SRGAN','[[Know the idea of each. ~~ Har ek ka idea jaano.]]','vision']]]],
mistakes:['[[Loading the model for each image. ~~ Har image par model load.]]','[[Choosing a small model that misses the recall target. ~~ Recall target chhodne wala chhota model.]]','[[Expecting a scalar UDF to aggregate. ~~ Scalar UDF se aggregate ki umeed.]]']};
