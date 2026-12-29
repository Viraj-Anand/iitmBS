const mem={
 pattern:'[[Data all day: process all day. ~~ Data din bhar: processing din bhar.]]',
 schedule:'[[Store UTC; schedule in local time on purpose. ~~ UTC rakho; schedule local time mein soch kar.]]'};
module.exports={mem,sheet:[['Processing',[
 ['ETL and ELT','[[where to transform ~~ kahan badlein]]','=before load, or after load','[[ELT keeps raw data. ~~ ELT kaccha data rakhta hai.]]','etl'],
 ['Pattern','[[freshness and load ~~ taazgi aur load]]','=batch, micro-batch, streaming','pattern','pattern'],
 ['UTC','[[cron across zones ~~ zones ke paar cron]]','\\text{UTC}=\\text{local}-\\text{offset}','schedule','schedule'],
 ['Lifecycle','[[old data ~~ purana data]]','=tier and delete by rule','[[Keep metadata. ~~ Metadata rakho.]]','meta']]]],
mistakes:['[[Changing stored event times to suit a new schedule. ~~ Naye schedule ke liye stored event times badalna.]]','[[Adding the offset when converting local to UTC. ~~ Local se UTC mein offset jodna.]]','[[Keeping a huge nightly batch when data arrives all day. ~~ Din bhar data aane par bhi bada raat ka batch.]]']};
