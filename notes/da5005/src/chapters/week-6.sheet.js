const mem={
 rnn:'[[Shared weights; count does not depend on length. ~~ Saanjhe weights; ginti lambai se nahi.]]',
 grad:'[[Clip explosions; gates fight vanishing. ~~ Phatne ko clip; gayab ke liye gates.]]',
 lstm:'[[Forget, input, output; four times the parameters. ~~ Forget, input, output; chaar guna parameters.]]',
 seq:'[[Encode, then decode word by word. ~~ Encode, phir shabd-shabd decode.]]',
 attn:'[[Softmax over scores, weighted sum of states. ~~ Scores ka softmax, states ka weighted sum.]]'};
module.exports={mem,sheet:[['RNN',[
 ['RNN','[[step ~~ step]]','\\tanh(Ux+Wh+b)','rnn','rnn'],
 ['Gradient','[[through time ~~ time mein]]','=vanish or explode','grad','grad'],
 ['LSTM','[[gates ~~ gates]]','4(h^2+hd+h)','lstm','lstm'],
 ['Seq2seq','[[translation ~~ translation]]','=encoder to decoder','seq','seq'],
 ['Attention','[[context ~~ context]]','c_t=\\sum\\alpha_{ti}h_i','attn','attn']]]],
mistakes:['[[Multiplying parameters by sequence length. ~~ Parameters ko sequence length se guna.]]','[[Forgetting the four sets in an LSTM. ~~ LSTM ke chaar sets bhoolna.]]','[[Saying clipping fixes vanishing gradients. ~~ Clipping se vanishing theek kehna.]]']};
