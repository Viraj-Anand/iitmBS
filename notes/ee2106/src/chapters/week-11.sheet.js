const mem={extend:"[[Encoding, datapath, control. ~~ Encoding, datapath, control.]]",
fault:"[[Test with an instruction that needs the other value. ~~ Doosri value wale instruction se test.]]",
cache:"[[Tag, index, offset. ~~ Tag, index, offset.]]",
amat:"[[Hit time plus miss cost. ~~ Hit time aur miss ka kharch.]]"};
module.exports={mem,sheet:[["Advanced",[["New instruction", "[[steps]]", "=[[encode, extend datapath, set control ~~ encode, datapath, control]]", "extend", "extend"], ["Stuck control", "[[test]]", "=[[needs the opposite value ~~ ulti value chahiye]]", "fault", "fault"], ["Index bits", "[[cache]]", "\\log_2(C/(B\\,w))", "cache", "cache"], ["AMAT", "[[time ~~ time]]", "t_{hit}+m\\,t_{pen}", "amat", "amat"]]]],mistakes:["[[Counting offset bits in the tag. ~~ Offset bits ko tag mein ginna.]]", "[[Forgetting ways when counting sets. ~~ Sets ginte waqt ways bhoolna.]]"]};
