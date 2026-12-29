const mem={
 prop:"[[Convex problem: local is global. ~~ Convex problem: local hi global.]]",
 dual:"[[Dual is never above primal. ~~ Dual kabhi primal se upar nahi.]]",
 kkt:"[[Balance, feasible, non negative, slack means zero. ~~ Santulan, feasible, negative nahi, dheela to zero.]]",
 lp:"[[Look at the corners. ~~ Corners dekho.]]"};
module.exports={mem,sheet:[["[[Duality and LP ~~ Duality aur LP]]",[
 ["Lagrangian","g≤0, h=0","f+\\sum u_ig_i+\\sum v_jh_j","dual","duality"],
 ["Weak duality","[[always ~~ hamesha]]","d^*\\le p^*","dual","duality"],
 ["Stationarity","KKT","\\nabla_xL=0","kkt","kkt"],
 ["Slackness","KKT","u_ig_i(x)=0","kkt","kkt"],
 ["Convex problem","[[minimise ~~ minimise]]","f,g_i\\text{ convex},\\;h_j\\text{ linear}","prop","convexopt"],
 ["LP dual","max cx, Ax≤b","\\min b^Ty,\\;A^Ty\\ge c","lp","lp"]]]],
mistakes:["[[Allowing a negative multiplier for an inequality. ~~ Inequality ke liye negative multiplier lena.]]","[[Writing a constraint as g ≥ 0 and keeping the same signs. ~~ Constraint ko g ≥ 0 likh kar wahi sign rakhna.]]","[[Assuming strong duality for any problem. ~~ Har problem mein strong duality maan lena.]]"]};
