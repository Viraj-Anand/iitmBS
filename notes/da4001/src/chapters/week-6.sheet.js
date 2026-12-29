const mem={
 fill:'[[Keys of the dictionary = names in braces. ~~ Dictionary ki keys = braces ke naam.]]',
 chain:'[[prompt | model | parser. invoke one, batch many. ~~ prompt | model | parser. invoke ek, batch kai.]]',
 memory:'[[The model is stateless. History is sent again. ~~ Model stateless hai. History dobara jaati hai.]]'};
module.exports={mem,sheet:[['LangChain',[
 ['Template','[[fill blanks ~~ khaali jagah bharo]]','=PromptTemplate.from_template(text)','fill','template'],
 ['Chain','[[connect steps ~~ steps jodo]]','=prompt | llm | parser','chain','chain'],
 ['Batch','[[many inputs ~~ kai inputs]]','=chain.batch([d1, d2])','[[List out, same order. ~~ List milti hai, same kram.]]','chain'],
 ['Parser','[[structured output ~~ structured output]]','=StrOutputParser, PydanticOutputParser','[[After the model. ~~ Model ke baad.]]','parser']]],
 ['Models',[
 ['Memory','[[chat history ~~ chat history]]','=buffer, window, summary','memory','memory'],
 ['Repeatable','[[same answer ~~ same jawab]]','=temperature=0','[[Keys stay in the environment. ~~ Keys environment mein.]]','api'],
 ['Prompting','[[better answers ~~ behtar jawab]]','=zero-shot, few-shot, chain of thought','[[State role and format. ~~ Role aur format batao.]]','prompting']]]],
mistakes:['[[Passing a key whose name differs from the variable. ~~ Variable se alag naam ki key dena.]]','[[Expecting a string from a chain that has no parser. ~~ Parser ke bina chain se string ki umeed.]]','[[A print step that does not return its input. ~~ Aisa print step jo input lautata nahi.]]']};
