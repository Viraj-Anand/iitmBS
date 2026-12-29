const mem={clean:"[[Standardise first, then dedupe, and keep the raw file. ~~ Pehle ek jaisa, phir dedupe, raw file sambhaal kar.]]",pandas:"[[groupby splits, then an aggregate summarises. ~~ groupby baant-ta hai, aggregate saar banata hai.]]",regex:"[[Anchor both ends when the whole line must match. ~~ Poori line milani ho to dono sire bandho.]]"};
module.exports={mem,sheet:[["[[Wrangle ~~ Wrangle]]",[
 ["[[Missing values ~~ Missing values]]","[[before analysis ~~ analysis se pehle]]","=[[drop or fill, and record it ~~ hatao ya bharo, aur likho]]","clean","clean"],
 ["groupby","[[summary per group ~~ har group ka saar]]","=[[split, apply, combine ~~ baanto, lagao, jodo]]","pandas","pandas"],
 ["[[Regex ~~ Regex]]","[[parse fixed layouts ~~ tay dhaanche ko parse]]","=[[groups capture fields ~~ group field pakadte hain]]","regex","regex"],
 ["Text to Columns","[[split a column ~~ column todna]]","=[[choose the delimiter ~~ delimiter chuno]]","clean","sheets"]]]],
mistakes:["[[Deduplicating before trimming and fixing case. ~~ Trim aur case theek kiye bina dedupe.]]","[[Filling missing values without noting it. ~~ Bina likhe missing values bharna.]]","[[Confusing %m, the month, with %M, the minute. ~~ %m mahina aur %M minute mein gadbad.]]"]};
