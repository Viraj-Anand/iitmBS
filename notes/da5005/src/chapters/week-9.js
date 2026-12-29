(()=>{
  calc('d-temp',[['temperature',.1,3,.1,1,1]],([T])=>{const e=[3,2,0].map(z=>Math.exp(z/T)),t=e[0]+e[1]+e[2];return{head:['word','probability'],rows:['apple','mango','stone'].map((w,i)=>[w,fx(e[i]/t,3)]),note:T<1?L('Sharper than at T = 1.','T = 1 se teekha.'):T>1?L('Flatter than at T = 1.','T = 1 se chapta.'):L('Plain softmax.','Saada softmax.')}});
  walk('d-beam',[
   ['Start','Shuruaat','Two beams with their log probabilities.','Do beams aur unke log probability.','A  "the cat"   -0.4\nB  "a dog"     -0.6'],
   ['Extend','Badhao','Every beam gets every continuation.','Har beam ko har agla shabd.','the cat sat  -0.4 - 1.2 = -1.6\nthe cat ran  -0.4 - 0.9 = -1.3\na dog sat    -0.6 - 0.3 = -0.9\na dog ran    -0.6 - 1.5 = -2.1'],
   ['Prune','Chhaanto','Keep the best two of all four, whatever their parent.','Chaaron mein best do rakho, parent jo bhi.','1  a dog sat    -0.9\n2  the cat ran  -1.3']]);
})();
