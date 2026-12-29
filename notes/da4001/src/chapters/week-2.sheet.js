const mem={
 metrics:'[[Precision: column. Recall: row. (rows actual) ~~ Precision: column. Recall: row. (rows actual)]]',
 logloss:'[[Minus ln of the probability given to the truth. ~~ Sach ko di gayi probability ka minus ln.]]',
 encode:'[[One-hot: one column per category. Ordinal: one column. ~~ One-hot: har category ka column. Ordinal: ek column.]]',
 overfit:'[[Train good, validation bad: overfit. ~~ Train accha, validation kharab: overfit.]]'};
module.exports={mem,sheet:[['Metrics and loss',[
 ['Precision','[[false alarms are costly ~~ jhoota alarm mehnga]]','P=\\dfrac{TP}{TP+FP}','metrics','metrics'],
 ['Recall','[[misses are costly ~~ chhootna mehnga]]','R=\\dfrac{TP}{TP+FN}','metrics','metrics'],
 ['F1','[[one number for both ~~ dono ka ek number]]','F_1=\\dfrac{2PR}{P+R}','[[Harmonic mean. ~~ Harmonic mean.]]','metrics'],
 ['Log loss','[[probabilities ~~ probabilities]]','-\\tfrac1n\\sum \\ln p_{\\text{true}}','logloss','loss']]],
 ['Models',[
 ['Entropy','[[tree splits ~~ tree splits]]','H=-\\sum p\\log_2 p','[[Gain = parent minus weighted children. ~~ Gain = parent minus weighted children.]]','trees'],
 ['Encoding','[[categories ~~ categories]]','=OneHotEncoder, OrdinalEncoder','encode','pipeline'],
 ['Grid fits','[[tuning cost ~~ tuning ka kharcha]]','\\prod n_i\\times k','[[Plus one refit. ~~ Plus ek refit.]]','tuning'],
 ['Overfit','[[diagnosis ~~ pehchaan]]','=validation loss rises','overfit','overfit']]]],
mistakes:['[[Mixing up rows and columns of the confusion matrix. ~~ Confusion matrix ki rows aur columns ulta lena.]]','[[Forgetting the dropped id column or the passthrough columns when counting. ~~ Columns ginte waqt drop hua id ya passthrough columns bhoolna.]]','[[Using 1 minus nothing: for label 0 the log loss needs 1 minus p. ~~ Label 0 ke liye log loss mein 1 minus p lena bhoolna.]]']};
