const mem={stuck:"[[Activate, then propagate. ~~ Activate, phir propagate.]]",
atpg:"[[One test per equivalence class. ~~ Har barabar class ka ek test.]]",
scan:"[[Shift in, capture, shift out. ~~ Andar, capture, bahar.]]",
bist:"[[Generator plus signature on chip. ~~ Chip par generator aur signature.]]"};
module.exports={mem,sheet:[["Digital test",[["Single stuck-at", "[[count ~~ ginti]]", "2N", "stuck", "stuck"], ["Propagation", "[[side inputs ~~ side inputs]]", "=[[AND 1, OR 0 ~~ AND 1, OR 0]]", "stuck", "stuck"], ["Scan cycles", "[[one capture ~~ ek capture]]", "(V+1)L+V", "scan", "scan"], ["LFSR", "[[max period]]", "2^n-1", "bist", "bist"]]]],mistakes:["[[Setting side inputs to the controlling value. ~~ Side input controlling value par rakhna.]]", "[[Forgetting that signature compaction can alias. ~~ Aliasing bhoolna.]]"]};
