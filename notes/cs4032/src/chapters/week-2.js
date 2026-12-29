(function(){
function longestDemo(){
  sorter('d-longest',
    [L('Extend current token','Current token badhao'),L('Start a new token','Naya token shuru karo')],
    [
      ['Scanning "cou" of "count", next char is "n"','"count" ka "cou" scan ho raha hai, agla char "n" hai',0,'n keeps the identifier going - still a valid identifier prefix.'],
      ['Scanning "x" (an identifier), next char is " " (space)','"x" (identifier) scan ho raha hai, agla char " " (space) hai',1,'Whitespace cannot extend an identifier - the token ends and the space is discarded.'],
      ['Scanning "12" (a number), next char is "3"','"12" (number) scan ho raha hai, agla char "3" hai',0,'Another digit keeps the number growing.'],
      ['Scanning "==" (already a valid operator), next char is "="','"==" (already valid operator) scan ho raha hai, agla char "=" hai',0,'If === is a valid token in this language, keep extending; maximal munch always prefers the longer match.'],
      ['Scanning "1" (a number), next char is "a"','"1" (number) scan ho raha hai, agla char "a" hai',1,'A letter cannot extend a plain number in most languages - "1" ends and "a" starts a new token.'],
    ]);
}
function dfaDemo(){
  machine('d-dfa',[{
    name:'Identifier DFA (letters then letters/digits)',
    states:['q0','q1'],
    start:'q0',
    accept:['q1'],
    sym:['a','b','1','2'],
    d:{ q0:{a:'q1',b:'q1'}, q1:{a:'q1',b:'q1',1:'q1',2:'q1'} },
    sample:'ab12'
  }]);
}
longestDemo(); dfaDemo();
})();
