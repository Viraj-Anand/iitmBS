module.exports={mem:{loops:'[[do while runs at least once; break leaves one loop. ~~ do while kam se kam ek baar; break ek hi loop chhodta hai.]]',switch:'[[No break, keep falling. ~~ Break nahi to girte raho.]]',cond:'[[Zero is false, everything else is true. ~~ Zero false, baaki sab true.]]'},
sheet:[['[[Control flow ~~ Control flow]]',[
['for','[[counting ~~ ginti]]','=start; then test, body, step','[[The step runs after continue too. ~~ continue ke baad bhi step chalta hai.]]','loops'],
['while, do while','[[unknown count ~~ anjaan ginti]]','=test before / test after','loops','loops'],
['break, continue','[[inside loops ~~ loops ke andar]]','=leave the loop / next round','[[Nearest loop only. ~~ Sirf paas wala loop.]]','loops'],
['switch','[[integer choices ~~ integer vikalp]]','=jump to the case, run downwards','switch','switch'],
['else','[[pairing ~~ jodi]]','=belongs to the nearest if without else','cond','cond']]]],
mistakes:['[[Forgetting that a missing break runs the next case as well. ~~ Bhool jaana ki break na ho to agla case bhi chalta hai.]]','[[Thinking break leaves both loops of a nested pair. ~~ Ye sochna ki break dono loops se nikalta hai.]]','[[Missing the semicolon after a for or while that makes the body empty. ~~ for ya while ke baad ka semicolon na dekhna, jo body khaali kar deta hai.]]']};
