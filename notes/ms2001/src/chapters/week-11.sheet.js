const mem={ab:"[[Random groups, one measure chosen first. ~~ Random group, maap pehle se chuna.]]",traps:"[[Compare changes, not just levels. ~~ Sirf level nahi, badlav compare karo.]]",clean:"[[Look at the rows before the totals. ~~ Total se pehle rows dekho.]]"};
module.exports={mem,sheet:[["[[Experiments and data ~~ Experiment aur data]]",[
 ["Lift","[[A/B result ~~ A/B natija]]","\\frac{p_B-p_A}{p_A}","ab","ab"],
 ["[[Revenue per visitor ~~ Revenue per visitor]]","[[buyers and basket ~~ kharidaar aur basket]]","\\text{conv}\\times AOV","ab","ab"],
 ["[[Difference in differences ~~ Difference in differences]]","[[no random split ~~ random bantwara nahi]]","\\Delta T-\\Delta C","traps","traps"],
 ["[[Join check ~~ Join jaanch]]","[[after merging ~~ merge ke baad]]","=[[row count and duplicate keys ~~ row count aur duplicate key]]","clean","clean"],
 ["[[Month on month ~~ Month on month]]","[[trend ~~ trend]]","\\frac{y_t-y_{t-1}}{y_{t-1}}","traps","monthly"]]]],
mistakes:["[[Stopping the test as soon as it looks good. ~~ Achha dikhte hi test rokna.]]","[[Reading percentage points as percent lift. ~~ Percentage point ko percent lift samajhna.]]","[[Summing after a join without checking duplicates. ~~ Duplicate jaanche bina join ke baad jodna.]]"]};
