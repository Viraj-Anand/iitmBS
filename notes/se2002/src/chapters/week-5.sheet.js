const mem={reg:"[[Slope is change per unit, R squared is share explained. ~~ Slope: har unit par badlav, R squared: samjhaaya hissa.]]",time:"[[Never let training see the future. ~~ Training ko bhavishya kabhi mat dikhao.]]",network:"[[Degree counts neighbours, betweenness counts bridges. ~~ Degree padosi ginta hai, betweenness pul.]]",llm:"[[Retrieve, give as context, then check. ~~ Laao, context do, phir jaancho.]]"};
module.exports={mem,sheet:[["[[Analyse ~~ Analyse]]",[
 ["R²","[[fit quality ~~ fit ki quality]]","1-\\frac{SSE}{SST}","reg","regression"],
 ["K-means","[[unlabelled groups ~~ bina label group]]","=[[choose k, try several starts ~~ k chuno, kai start]]","reg","cluster"],
 ["ARIMA","[[time series ~~ time series]]","=[[AR, differencing, MA ~~ AR, differencing, MA]]","time","time"],
 ["[[Centrality ~~ Centrality]]","[[who matters in a network ~~ network mein kaun khaas]]","=[[degree, betweenness, closeness ~~ degree, betweenness, closeness]]","network","network"],
 ["Cosine","[[compare embeddings ~~ embedding compare]]","\\frac{a\\cdot b}{\\|a\\|\\|b\\|}","llm","llm"]]]],
mistakes:["[[Reading correlation as cause. ~~ Correlation ko wajah maanna.]]","[[Running K-means on features with very different scales. ~~ Bahut alag scale wale features par K-means.]]","[[Trusting model output without checking it. ~~ Model ka jawab bina jaanche maan lena.]]"]};
