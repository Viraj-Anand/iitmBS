(()=>{
  sorter('d-pickt',[['Cloud Storage'],['Cloud Functions'],['Spark'],['Kafka or Pub/Sub']],[
    ['Keep five years of raw logs cheaply.','Paanch saal ke raw logs sasta rakhna.',0,'Object storage.','Object storage.'],
    ['Make a thumbnail whenever a photo is uploaded.','Photo upload hote hi thumbnail banana.',1,'One small task per event.','Har event ka chhota kaam.'],
    ['Join two terabyte tables every night.','Har raat do terabyte tables join.',2,'Distributed processing.','Distributed processing.'],
    ['Buffer a flood of booking messages for several readers.','Booking messages ki baadh ko kai readers ke liye buffer.',3,'A message log or topic.','Message log ya topic.']]);
  walk('d-check',[
    ['Volume','Volume','How much data per day, and at what peak rate?','Din mein kitna data, aur peak rate kya?'],
    ['Freshness','Taazgi','Is an answer in seconds needed, or is tomorrow fine?','Jawab seconds mein chahiye ya kal chalega?'],
    ['Failure','Failure','If a machine dies, from where do you replay? Can a step run twice safely?','Machine mare to kahan se replay? Step do baar chale to safe hai?'],
    ['Capacity','Capacity','Is processing time per batch below the arrival interval?','Har batch ka processing time aane ke interval se kam hai?'],
    ['Cost','Kharcha','What runs all the time, and what can stop when idle?','Kya hamesha chalta hai, aur kya khaali waqt band ho sakta hai?']]);
})();
