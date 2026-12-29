module.exports={mem:{fork:'[[fork returns 0 in the child, the child\u2019s pid in the parent. ~~ fork child mein 0 deta hai, parent mein child ka pid.]]',exitwait:'[[A zombie has exited; wait() removes its entry. An orphan\u2019s parent exited first; init adopts it. ~~ Zombie exit ho chuka; wait() uski entry hataata hai. Orphan ka parent pehle exit hua; init use apna leta hai.]]'},
sheet:[['[[fork, exit, wait ~~ fork, exit, wait]]',[
['fork() in parent','[[returns ~~ deta hai]]','=\\text{child pid}','fork','fork'],
['fork() in child','[[returns ~~ deta hai]]','=0','fork','fork'],
['Zombie','[[exited, not yet waited ~~ exit hua, wait nahi hua]]','=\\text{exit() done, wait() pending}','exitwait','exitwait'],
['Orphan','[[parent gone first ~~ parent pehle gaya]]','=\\text{reparented to init}','exitwait','exitwait'],
['Daemon','[[deliberate background ~~ jaan boojhkar background]]','=\\text{willing orphan}','exitwait','exitwait']]]],
mistakes:['[[Thinking fork returns the same value to both parent and child. ~~ Ye sochna ki fork parent aur child dono ko ek hi value deta hai.]]','[[Assuming the parent\u2019s print always happens before the child\u2019s. ~~ Ye maan lena ki parent ka print hamesha child se pehle hota hai.]]','[[Calling any orphan a daemon; a daemon detaches itself on purpose. ~~ Har orphan ko daemon keh dena; daemon jaan boojhkar alag hota hai.]]']};
