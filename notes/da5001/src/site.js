// Everything that belongs to this site. langs: texts are written as [[English ~~ Hinglish]] and a button switches.
module.exports={
 name:'Introduction to Big Data',key:'da5001',langs:true,lib:['hero.js'],
 desc:'Week by week notes on big data in English and Hinglish: MapReduce, cloud, data pipelines, Spark, ETL, query optimization, Pub/Sub, Kafka, Structured Streaming, machine learning and deep learning at scale.',
 intro:'[[Short notes for every week, with an everyday comparison, something to try, and questions that explain your mistake. ~~ Har week ke chhote notes: ek roz-marra ki misaal, kuch khud karke dekhne ko, aur sawaal jo galti samjhate hain.]]',
 links:[["Try it", "#problems"], ["Weeks", "#chapters"], ["PYQs", "../../practice/?code=DA5001&exam=weekwise"]],
 problems:[['[[Count words with map and reduce ~~ Map aur reduce se words gino]]','week-1:d-mapred'],['[[Jobs, stages and tasks ~~ Jobs, stages aur tasks]]','week-4:d-stages'],['[[Schedule across time zones ~~ Time zones ke paar schedule]]','week-5:d-tz'],['[[Who gets the Pub/Sub message? ~~ Pub/Sub message kise milega?]]','week-7:d-pubsub'],['[[Spread partitions over consumers ~~ Partitions consumers mein baanto]]','week-8:d-part'],['[[Fit a model into a latency budget ~~ Model ko latency budget mein bitho]]','week-10:d-latency']]};
