module.exports={mem:{sr:'[[Shift: push next token. Reduce: pop matched right side, push the left-side non-terminal. ~~ Shift: agla token push karo. Reduce: matched right side pop karo, left-side non-terminal push karo.]]',lrtable:'[[Closure: dot before a non-terminal adds its productions, dot at start. Goto: advance the dot past a symbol. ~~ Closure: dot non-terminal se pehle ho to uske productions jodo, dot shuru mein. Goto: dot ko symbol ke aage badhao.]]'},
sheet:[['[[Shift-reduce and LR items ~~ Shift-reduce aur LR items]]',[
['Shift','[[push token ~~ token push]]','=\\text{stack}\\gets\\text{stack}+\\text{token}','sr','sr'],
['Reduce','[[pop, push NT ~~ pop, NT push]]','\\alpha\\to A','sr','sr'],
['LR item','[[dot in production ~~ production mein dot]]','A\\to\\alpha\\cdot\\beta','lrtable','lrtable'],
['Closure','[[dot before NT ~~ dot NT se pehle]]','\\text{add }B\\to\\cdot\\gamma','lrtable','lrtable'],
['Goto(I,X)','[[advance past X ~~ X ke aage badhao]]','=\\text{next state}','lrtable','lrtable']]]],
mistakes:['[[Trying to reduce before checking that the top of the stack actually matches a production\u2019s right side. ~~ Ye check kiye bina reduce karne ki koshish karna ki stack ka top kisi production ke right side se match karta hai.]]']};
