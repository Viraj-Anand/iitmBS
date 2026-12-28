const mem={brackets:'One bracket, one column. Two brackets, a table.',chain:'Each call works on what the last one left.',loc:'loc: names, end included. iloc: places, end left out.',mask:'Brackets around each condition, & and | between them.',copy:'If you did not store it, it did not happen.',ddof:'pandas n minus 1, NumPy n.',box:'The line is the median. The box holds the middle half.'};
module.exports={mem,sheet:[['Look and choose',[
 ['Series or DataFrame','inputs for a model','\\texttt{df[["x"]]}\\text{: table}\\quad\\texttt{df["x"]}\\text{: Series}','brackets','make'],
 ['Chained head and tail','reading code','\\texttt{head(a).tail(b)}\\text{: rows }a-b+1\\text{ to }a','chain','look'],
 ['loc and iloc','choosing cells','\\texttt{loc[2:4]}\\text{: 3 rows}\\quad\\texttt{iloc[2:4]}\\text{: 2 rows}','loc','loc'],
 ['Mask','filtering rows','\\texttt{df[(a > 1) \\& (b < 5)]}','mask','mask']]],
['Change and measure',[
 ['Drop and axis','removing columns','\\texttt{axis=0}\\text{: rows}\\quad\\texttt{axis=1}\\text{: columns}','copy','drop'],
 ['Standard deviation','comparing results','\\text{pandas: }n-1\\quad\\text{NumPy: }n','ddof','stats'],
 ['Box plot','outliers and groups','\\text{box: }Q_1\\text{ to }Q_3,\\ \\text{whisker: }1.5\\,(Q_3-Q_1)','box','which']]]],
mistakes:['Writing and or or between two conditions.','Forgetting that a label slice includes its end.','Calling drop without keeping the result.','Giving a Series to a model that expects a table.','Expecting np.std and Series.std to agree.'],
map:['pandas',[['l','Tables','frame',[['Series, DataFrame','make'],['first look','look']]],['l','Choosing','select',[['loc and iloc','loc'],['masks','mask'],['sorting','sort']]],['l','Changing','change',[['drop and axis','drop'],['statistics','stats'],['NumPy','arrays']]],['r','Charts','charts',[['which chart','which']]],['r','Read the code','practice',[['what does it print','prints'],['share and mean','p-share']]]]]};
