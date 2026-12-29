module.exports={mem:{phase:'[[Lexical catches bad tokens, syntax catches bad shape, semantic catches bad meaning. ~~ Lexical bure tokens pakadta hai, syntax bura shape, semantic bura meaning.]]',ir:'[[Direct translation needs M*N backends; going through an IR needs only M+N. ~~ Direct translation ko M*N backends chahiye; IR se sirf M+N.]]'},
sheet:[['[[Compiler phases ~~ Compiler phases]]',[
['Lexical analysis','[[tokens ~~ tokens]]','=\\text{characters}\\to\\text{tokens}','phase','phases'],
['Syntax analysis','[[parse tree ~~ parse tree]]','=\\text{tokens}\\to\\text{tree}','phase','phases'],
['Semantic analysis','[[types, scope ~~ types, scope]]','=\\text{checks meaning}','phase','phases'],
['Direct translation cost','[[without IR ~~ IR ke bina]]','=M\\times N\\text{ backends}','ir','ir'],
['Via an IR','[[with IR ~~ IR ke saath]]','=M+N\\text{ pieces of work}','ir','ir']]]],
mistakes:['[[Thinking an undeclared variable is a syntax error - it is semantic, since the sentence shape is still valid. ~~ Ye sochna ki undeclared variable syntax error hai - ye semantic hai, kyunki sentence ka shape abhi bhi valid hai.]]']};
