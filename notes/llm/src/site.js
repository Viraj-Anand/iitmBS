// Everything that belongs to one site. key: short prefix for what the browser remembers (theme, progress), different for every site.
module.exports={
 name:'Large language models',key:'llm',
 desc:'Interactive notes on large language models, from attention to today\'s models, with demos, real cases and interview questions.',
 intro:'Learn how language models work, with examples to try out and questions to check yourself. Change the numbers, make a guess before each demo, and answer questions as you read.',
 // weeks as in the lectures: there are none for weeks 6, 9 and 10
 weeks:[[1,['attention','encoder']],[2,['decoder','stack']],[3,['gpt']],[4,['decoding','bert']],[5,['bpe','wordpiece']],[7,['bart-gpt2','t5']],[8,['scaling','choices','webdata','datasets']],[11,['sparse','flash','kv']],[12,['rope','alibi']]],
 beyond:['assistant','today'],
 links:[['Weeks','#chapters'],['Problems','#problems']],
 play:null,
 problems:[
 ['The model writes the same half sentence again and again','decoding:loops'],
 ['The same question at temperature 0 gives different answers','decoding:zero'],
 ['A sentence in Hindi costs several times as much as in English','bpe:tax'],
 ['Training runs for two days, then the loss jumps','stack:opt'],
 ['Nearly perfect in the test, poor on new tasks','datasets:leak'],
 ['The summary reads well, but one fact was never in the text','bart-gpt2:headlines'],
 ['Twenty documents fit in, and the right one is overlooked','alibi:middle'],
 ['Twice the length of the text, and the memory is full','encoder:price'],
 ['Users wait eight seconds for the first word','kv:two'],
 ['After more training, it praises every bad idea','assistant:praise'],
 ['Only 5 % of the weights work, and still it does not fit','today:price'],
 ['Beyond 2048 tokens, only nonsense comes out','rope:beyond']]};
