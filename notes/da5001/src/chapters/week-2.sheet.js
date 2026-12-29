const mem={
 models:'[[IaaS: machines. PaaS: platform, bring code. SaaS: just use. ~~ IaaS: machines. PaaS: platform, code lao. SaaS: bas use.]]',
 native:'[[Scalable, resilient, manageable, observable: all, always. ~~ Scalable, resilient, manageable, observable: sab, hamesha.]]',
 serverless:'[[Short, stateless, event driven. ~~ Chhota, stateless, event wala.]]',
 functions:'[[An event starts it; the event says what happened. ~~ Event chalata hai; event batata hai kya hua.]]'};
module.exports={mem,sheet:[['Cloud',[
 ['Service models','[[who manages what ~~ kaun kya sambhale]]','=IaaS, PaaS, SaaS','models','models'],
 ['Cloud-native','[[design goal ~~ design ka lakshya]]','=scalable, resilient, manageable, observable','native','native'],
 ['Serverless','[[on demand code ~~ zaroorat par code]]','=scale from zero, pay per use','serverless','serverless'],
 ['Cloud Function','[[react to events ~~ event par react]]','=HTTP, Pub/Sub, bucket change','functions','functions'],
 ['Object storage','[[keep files ~~ files rakho]]','=GCS','[[Apart from compute. ~~ Compute se alag.]]','storage']]]],
mistakes:['[[Calling an app cloud-native because it only scales. ~~ Sirf scale karne par cloud-native kehna.]]','[[Relying on state between function calls. ~~ Calls ke beech state par bharosa.]]','[[Treating a managed platform as plain IaaS. ~~ Managed platform ko IaaS samajhna.]]']};
