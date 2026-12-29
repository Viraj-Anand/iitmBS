// shared by the quiz files: brute force over strings, so that numbers are computed and never typed
const strings=(sym,n)=>n?strings(sym,n-1).flatMap(s=>sym.map(c=>s+c)):[''];
const count=(sym,n,test)=>strings(sym,n).filter(test).length;
module.exports={strings,count};
