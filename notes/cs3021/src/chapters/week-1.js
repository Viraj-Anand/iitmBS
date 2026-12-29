machine('d-dfa',[{name:'even 1s',sym:['0','1'],states:['E','O'],start:'E',accept:['E'],d:{E:{0:['E'],1:['O']},O:{0:['O'],1:['E']}},sample:'10110'},
 {name:'ends in 01',sym:['0','1'],states:['A','B','C'],start:'A',accept:['C'],d:{A:{0:['B'],1:['A']},B:{0:['B'],1:['C']},C:{0:['B'],1:['A']}},sample:'11001'},
 {name:'contains 11',sym:['0','1'],states:['A','B','C'],start:'A',accept:['C'],d:{A:{0:['A'],1:['B']},B:{0:['A'],1:['C']},C:{0:['C'],1:['C']}},sample:'0101100'}]);
machine('d-nfa',[{name:'ends in 01',sym:['0','1'],states:['p','q','r'],start:'p',accept:['r'],d:{p:{0:['p','q'],1:['p']},q:{1:['r']}},sample:'1001'},
 {name:'third from end is 1',sym:['0','1'],states:['s','a','b','c'],start:'s',accept:['c'],d:{s:{0:['s'],1:['s','a']},a:{0:['b'],1:['b']},b:{0:['c'],1:['c']}},sample:'01101'}]);
