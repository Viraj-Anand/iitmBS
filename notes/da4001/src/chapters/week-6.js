(()=>{
  pickshow('d-fill',[['{"country": "Japan"}',0],['{"city": "Japan"}',1],['"Japan"',2]],v=>({pre:'template: "Name the capital of {country}."\ninvoke('+['{"country": "Japan"}','{"city": "Japan"}','"Japan"'][v]+')\n\n'+(v===1?'KeyError: missing variable "country"':'"Name the capital of Japan."'),
    note:v===0?L('The key matches the name in braces.','Key braces wale naam se match karti hai.'):v===1?L('The key does not match, so formatting fails.','Key match nahi karti, formatting fail.'):L('With exactly one variable, LangChain also accepts a bare string.','Sirf ek variable ho to LangChain seedhi string bhi le leta hai.')}));
  walk('d-chainflow',[
    ['Input','Input','You pass a dictionary to the chain.','Chain ko dictionary dete ho.','{"country": "France"}'],
    ['Prompt','Prompt','The template fills the blank and gives a prompt value.','Template khaali jagah bharta hai aur prompt value deta hai.','"What is the capital of France?"'],
    ['Model','Model','The model returns a message object, not a plain string.','Model message object deta hai, saada string nahi.','AIMessage(content="Paris.", ...)'],
    ['Parser','Parser','The string parser takes out the content.','String parser content nikaal leta hai.','"Paris."']]);
})();
