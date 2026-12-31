const mem={
 sense:'[[Engineering sense: a rough estimate tells you where to look first. ~~ Engineering sense: rough andaza batata hai pehle kahan dekhna hai.]]',
 collab:'[[Ask clear questions, write down assumptions, share drafts early; give feedback about the work, not the person. ~~ Saaf sawaal poocho, assumptions likho, drafts jaldi share karo; insaan nahi, kaam ke baare mein feedback do.]]',
 breaking:'[[Split the goal into testable steps; test the least certain part first. ~~ Goal ko testable steps mein todo; sabse kam certain part pehle test karo.]]'
};
module.exports={mem,sheet:[
 ['Engineering sense',[
  ['Rough estimate','Scale first, then write code','E','sense','sense'],
  ['Where to look','Narrow the search before detail work','W','sense','sense']
 ]],
 ['Working with others',[
  ['Assumptions','Write them down so others can check','AS','collab','collab'],
  ['Specific feedback','Name the work and the problem','FB','collab','collab']
 ]],
 ['Breaking it down',[
  ['Testable steps','Small enough to check today','TS','breaking','breaking'],
  ['Risk first','Test the least certain part early','RF','breaking','breaking']
 ]]
],
mistakes:[
 '[[Writing a lot of code before estimating whether the approach can work at all. ~~ Yeh estimate kiye bina ki approach kaam karegi bhi ya nahi, bahut saara code likh dena.]]',
 '[[Criticising a teammate instead of the specific problem in their work. ~~ Teammate ke kaam ki specific problem ke bajaye insaan ki aalochana karna.]]',
 '[[Leaving the riskiest part for last, when a wrong assumption would waste everything. ~~ Sabse risky part ko aakhir ke liye chhodna, jab galat assumption sab kuch waste kar sakti ho.]]'
]};
