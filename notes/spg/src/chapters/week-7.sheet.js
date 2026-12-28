module.exports={
 mem:{
  basics:'[[Track cash flow; shift earnings from your working years to cover your whole life. ~~ Cash flow track karo; earnings ko working years se poori life cover karne ke liye shift karo.]]',
  compound:'[[Compound interest beats simple interest over time. CAGR ignores intermediate flows; IRR accounts for them. NPV above zero = viable; Payback ignores time value of money. ~~ Compound interest time ke saath simple interest se behtar hai. CAGR beech ke flows ignore karta hai; IRR unhe account karta hai. NPV zero se upar = viable; Payback money ki time value ignore karta hai.]]',
  plan:'[[Risk order: Cash, Fixed Income/Debt, Property, Equity. Actively choose your tax regime each year; mutual funds come in Equity/Debt/Hybrid/Index/ELSS types. ~~ Risk order: Cash, Fixed Income/Debt, Property, Equity. Har saal apna tax regime actively choose karo; mutual funds Equity/Debt/Hybrid/Index/ELSS types mein aate hain.]]'
 },
 sheet:[
  ['Personal finance basics',[
   ['Cash flow','Income vs expenses, EMIs, savings','CF','basics','basics'],
   ['Start early','Fund the decades before and after earning years','SE','basics','basics']
  ]],
  ['Returns and compounding',[
   ['Simple vs Compound interest','Simple: only on principal. Compound: on principal plus past interest \u2014 always better long-term','SI/CI','compound','compound'],
   ['CAGR','Ending vs beginning value, constant rate, ignores in-between cash flows','CAGR','compound','compound'],
   ['IRR','Discount rate that makes NPV zero, accounts for timing/size of flows','IRR','compound','compound'],
   ['NPV','Present value of future flows minus initial investment; above zero is viable','NPV','compound','compound'],
   ['Payback Period','Time to recover initial investment; ignores time value of money','PB','compound','compound']
  ]],
  ['Asset classes, funds and tax',[
   ['Risk order','Cash < Fixed Income/Debt < Property < Equity','R','plan','plan'],
   ['Mutual fund types','Equity, Debt, Hybrid, Index, ELSS','MF','plan','plan'],
   ['Tax regime','Old vs new, choose actively each year','TR','plan','plan']
  ]]
 ],
 mistakes:[
  '[[Assuming the exact amount saved per month matters more than how early you start. ~~ Yeh assume karna ki har mahine save kiya gaya exact amount usse zyada matter karta hai ki kitni jaldi shuru kiya.]]',
  '[[Using CAGR when a project has multiple cash flows at different times \u2014 CAGR ignores them, IRR does not. ~~ CAGR use karna jab ek project ke multiple cash flows alag times par hon \u2014 CAGR unhe ignore karta hai, IRR nahi.]]',
  '[[Judging an investment only by Payback Period, which ignores the time value of money entirely. ~~ Ek investment ko sirf Payback Period se judge karna, jo money ki time value bilkul ignore karta hai.]]',
  '[[Putting all savings in one "safe" option instead of spreading across the risk-ordered asset classes. ~~ Sab savings ek "safe" option mein daal dena, risk-ordered asset classes mein phailaane ke bajaye.]]'
 ]
};
