module.exports={mem:{internals:'[[Logging makes a multi-write operation all-or-nothing across a crash. ~~ Logging ek multi-write operation ko crash ke baar bhi all-or-nothing banata hai.]]',security:'[[Permissions are owner, group, other, each with read, write, execute, checked at open time. ~~ Permissions owner, group, other hote hain, har ek read, write, execute ke saath, open ke waqt check hote hain.]]'},
sheet:[['[[File systems ~~ File systems]]',[
['Logging','[[recovery ~~ recovery]]','=\\text{log}\\to\\text{commit}\\to\\text{replay or discard}','internals','internals'],
['Permission bits','[[three groups of three ~~ teen-teen ke teen group]]','=\\text{owner, group, other}\\times\\text{rwx}','security','security'],
['Checked','[[when ~~ kab]]','=\\text{at open, not every access}','security','security']]]],
mistakes:['[[Thinking a half-done operation is fine as long as the disk itself is not damaged. ~~ Ye sochna ki disk kharab na ho to aadha-done operation bhi theek hai.]]','[[Applying the owner\u2019s permission bits to someone who is only in the group. ~~ Sirf group mein hone wale par owner ke permission bits laga dena.]]']};
