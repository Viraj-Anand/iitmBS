const mem={oee:"[[Time, speed, goodness. ~~ Samay, speed, quality.]]",margin:"[[Margin over price, markup over cost. ~~ Margin price par, markup cost par.]]",rop:"[[Use during the wait, plus a cushion. ~~ Intezaar ka istemaal, plus gaddi.]]"};
module.exports={mem,sheet:[["[[Production and money ~~ Production aur paisa]]",[
 ["OEE","[[machine performance ~~ machine performance]]","A\\times P\\times Q","oee","oee"],
 ["[[Start quantity ~~ Shuruati quantity]]","[[scrap ~~ scrap]]","\\frac{\\text{good}}{y_1y_2}","oee","scrap"],
 ["Break-even","[[enough to cover fixed ~~ fixed cover karne layak]]","\\frac{F}{p-v}","margin","costs"],
 ["Margin","[[share of price ~~ price ka hissa]]","\\frac{p-c}{p}","margin","costs"],
 ["[[Reorder point ~~ Reorder point]]","[[when to order ~~ kab order]]","dL+SS","rop","reorder"]]]],
mistakes:["[[Adding the three OEE factors instead of multiplying. ~~ OEE ke factor guna ki jagah jodna.]]","[[Adding scrap percentages across operations. ~~ Alag operation ke scrap percent jodna.]]","[[Mixing up margin and markup. ~~ Margin aur markup mein gadbad.]]"]};
