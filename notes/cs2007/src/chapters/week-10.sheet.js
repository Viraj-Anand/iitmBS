const mem={
 marg:"[[Short w, wide road. ~~ Chhota w, chaudi sadak.]]",
 dual:"[[Only support vectors shape w. ~~ w ko sirf support vectors banate hain.]]",
 soft:"[[Slack is the hinge loss. ~~ Slack hi hinge loss.]]"};
module.exports={mem,sheet:[["SVM",[
 ["Primal","separable","\\min\\tfrac12\\|w\\|^2,\\ y_iw^Tx_i\\ge1","marg","margin"],
 ["Width","strip","2/\\|w\\|","marg","margin"],
 ["Weights","from dual","w=\\sum\\alpha_iy_ix_i","dual","dual"],
 ["Slackness","hard margin","\\alpha_i(1-y_iw^Tx_i)=0","dual","dual"],
 ["Soft margin","noisy data","\\tfrac12\\|w\\|^2+C\\sum\\xi_i","soft","soft"],
 ["Hinge","per point","\\max(0,1-y_iw^Tx_i)","soft","soft"]]]],
mistakes:["[[Writing the width as 1 over the length. ~~ Chaudai ko 1 bata length likhna.]]","[[Forgetting labels in w. ~~ w mein labels bhoolna.]]","[[Saying large C widens the margin. ~~ Bade C se margin chauda kehna.]]"]};
