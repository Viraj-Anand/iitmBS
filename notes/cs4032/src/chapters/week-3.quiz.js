module.exports=({group,num,mc})=>{
mc('grammar','[[In a leftmost derivation, at each step you expand... ~~ Leftmost derivation mein, har step par expand karte ho...]]',[
 ['the leftmost non-terminal remaining in the current form',1,'Right: that is exactly what makes it "leftmost".'],
 ['whichever non-terminal has the shortest production',0,'The choice of which non-terminal to expand is about position (leftmost), not production length.'],
 ['the rightmost non-terminal remaining',0,'That describes a rightmost derivation instead.'],
 ['a random non-terminal each time',0,'Leftmost derivations are not random - they always pick the leftmost one.']],
 '[[What does a leftmost derivation guarantee about order? ~~ Leftmost derivation order ke baare mein kya guarantee karti hai?]]','[[Non-terminals are always expanded left to right, never out of order. ~~ Non-terminals hamesha left se right expand hote hain, kabhi order se bahar nahi.]]');
group('[[Grammars in practice ~~ Grammars practice mein]]');
num('Steps in a leftmost derivation','grammar',[[3],[4],[5]],n=>{
  const steps=2*n-1;
  return{q:`[[Using E \u2192 E + E | id, how many expansion steps does a leftmost derivation of a sum of ${n} ids (joined by +) take? ~~ E \u2192 E + E | id use karte hue, ${n} ids (+ se jude) ke sum ki leftmost derivation mein kitne expansion steps lagte hain?]]`,a:steps,
  w:[[n,'That undercounts it - you need one E\u2192E+E step for each + sign, plus one E\u2192id step for each id.']],h:'[[You need n-1 uses of E\u2192E+E (one per plus sign) and n uses of E\u2192id (one per id). ~~ n-1 baar E\u2192E+E chahiye (har + ke liye) aur n baar E\u2192id (har id ke liye).]]',s:`<p>(${n}-1) + ${n} = ${steps} steps.</p>`};
});
mc('topdown','[[Why does recursive descent fail on E \u2192 E + T? ~~ Recursive descent E \u2192 E + T par kyun fail hota hai?]]',[
 ['the function for E calls itself immediately, before consuming any input, looping forever',1,'Right: this is left recursion, and it sends recursive descent into infinite recursion.'],
 ['the grammar is ambiguous',0,'Left recursion and ambiguity are different problems; this grammar can be unambiguous and still break recursive descent.'],
 ['E + T has too many symbols on the right side',0,'Length of the right side is not the issue; where E appears (at the very start) is.'],
 ['recursive descent cannot handle addition at all',0,'It handles addition fine once the grammar is rewritten to remove left recursion.']],
 '[[What does "left recursive" mean here? ~~ "Left recursive" ka yahan matlab kya hai?]]','[[The non-terminal appears as the very first symbol of its own production. ~~ Non-terminal apne hi production ka sabse pehla symbol hota hai.]]');
};
