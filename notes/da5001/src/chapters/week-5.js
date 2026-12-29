(()=>{
  calc('d-tz',[['UTC offset in hours',-8,9,1,3]],([o])=>{const u=(1-o+24)%24;return{head:['quantity','value'],rows:[['local run time','01:00'],['UTC run time',String(u).padStart(2,'0')+':00'],['UTC day',1-o<0?'previous day':1-o>=24?'next day':'same day']],note:L(`At offset ${o}, 1 AM local is ${u}:00 UTC.`,`Offset ${o} par local 1 AM matlab ${u}:00 UTC.`)}});
  sorter('d-mode',[['Batch'],['Streaming']],[
    ['Monthly salary slips.','Mahine ki salary slips.',0,'Once a month is fresh enough.','Mahine mein ek baar kaafi.'],
    ['Block a card within seconds of a suspicious payment.','Shaqi payment ke kuch second mein card block.',1,'It cannot wait.','Intezaar nahi kar sakta.'],
    ['Retrain a model every Sunday.','Har Sunday model retrain.',0,'A fixed schedule over stored data.','Stored data par tay schedule.'],
    ['Live count of bookings per destination.','Har destination ki live booking ginti.',1,'Records arrive all the time.','Records lagataar aate hain.']]);
})();
