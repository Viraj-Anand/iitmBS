const mem={split:'Split the rows, calculate once per part, combine.',four:'agg shrinks, transform keeps every row, filter keeps whole groups.',size:'size counts rows, count counts values.',vector:'Whole columns before apply, apply before a loop.',merge:'Same key: multiply. No partner: how decides.',concat:'concat stacks and keeps old labels.'};
module.exports={mem,sheet:[['Groups',[
 ['groupby','a number for each group','\\texttt{df.groupby("g")["x"].mean()}','split','idea'],
 ['agg, transform, filter','choosing the shape','\\text{groups}\\ \\vert\\ \\text{rows}\\ \\vert\\ \\text{rows of passing groups}','four','four'],
 ['size and count','columns with gaps','\\texttt{size}\\text{: all}\\quad\\texttt{count}\\text{: filled}','size','size'],
 ['Fill by group','missing values','\\texttt{s.fillna(g.transform("mean"))}','vector','gaps']]],
['Joins',[
 ['merge','adding columns by key','\\sum n_{\\text{left}}\\cdot n_{\\text{right}}','merge','merge'],
 ['concat','stacking tables','\\text{rows add up, missing columns become NaN}','concat','concat']]]],
mistakes:['Reading filter as a condition on single rows.','Using mean where fillna needs transform.','Joining on a key that is not unique.','Forgetting that inner is the default of merge.','Stacking tables without ignore_index=True.'],
map:['Groups and joins',[['l','Split','split',[['the idea','idea'],['four endings','four'],['size and count','size']]],['l','Features','fill',[['fill gaps','gaps'],['map and apply','mapapply']]],['r','Joining','join',[['merge','merge'],['concat','concat'],['pivot','pivot']]],['r','Read the code','practice',[['what does it print','prints'],['which rows remain','p-dept']]]]]};
