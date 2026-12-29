module.exports={mem:{algo:'[[FCFS is simple but suffers the convoy effect; SJF is optimal but can starve long jobs. ~~ FCFS simple hai par convoy effect; SJF optimal hai par lambe jobs ko starve kar sakta hai.]]',gantt:'[[Waiting time, arrival at 0, is completion time minus burst. ~~ Waiting time, arrival 0 par, completion time minus burst hai.]]'},
sheet:[['[[Scheduling ~~ Scheduling]]',[
['FCFS','[[arrival order ~~ arrival order]]','=\\text{run to completion, in order}','algo','algo'],
['SJF','[[shortest next ~~ sabse chhota next]]','=\\text{minimum average wait, can starve}','algo','algo'],
['Round Robin','[[fair slices ~~ fair slices]]','=\\text{quantum each turn}','algo','algo'],
['Waiting time','[[arrival 0 ~~ arrival 0]]','=\\text{completion}-\\text{burst}','gantt','gantt'],
['Turnaround time','[[any arrival ~~ koi bhi arrival]]','=\\text{completion}-\\text{arrival}','gantt','gantt']]]],
mistakes:['[[Reporting the completion time when the waiting time was asked. ~~ Waiting time poochhne par completion time bata dena.]]','[[Forgetting that SJF looks only at the processes that have already arrived. ~~ Ye bhool jaana ki SJF sirf un processes ko dekhta hai jo pahunch chuke hain.]]','[[In Round Robin, forgetting to send an unfinished process to the back of the queue. ~~ Round Robin mein adhoore process ko queue ke peeche bhejna bhool jaana.]]']};
