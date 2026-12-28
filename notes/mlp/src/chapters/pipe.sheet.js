const mem={pipeline:'Every step but the last must transform.',names:'Step, two underscores, setting.',leak:'Whatever learns belongs inside the pipeline.',ct:'Name, object, columns. The rest is dropped.',errors:'Brackets after the class, brackets around the names.',weights:'All rows, divided by classes times rows of the class.',sampling:'Split first, then sample, and only the training rows.'};
module.exports={mem,sheet:[['Chain',[
 ['Pipeline','several steps and a model','\\text{fit: }\\texttt{fit\\_transform}\\dots\\texttt{fit}\\quad\\text{predict: }\\texttt{transform}\\dots\\texttt{predict}','pipeline','pipeline'],
 ['Setting of a step','grid search','\\texttt{step\\_\\_setting}','names','names'],
 ['No leaks','cross-validation','\\text{fit on training folds only}','leak','leak']]],
['Columns',[
 ['ColumnTransformer','numbers and texts','\\texttt{(name, object, [columns])},\\ \\texttt{remainder="drop"}','ct','ct'],
 ['FeatureUnion','several views of all columns','\\text{columns add up}','errors','union']]],
['Rare classes',[
 ['Balanced class weight','imbalanced classes','w_c=\\frac{n}{K\\cdot n_c}','weights','weights'],
 ['Oversampling and SMOTE','few rows of one class','\\text{split}\\to\\text{sample the training rows}','sampling','sampling']]]],
mistakes:['Passing a class instead of an object.','Expecting unmentioned columns to stay.','Selecting features before cross-validation.','Oversampling before the split.','Writing one underscore instead of two.'],
map:['Pipelines',[['l','Chain','chain',[['Pipeline','pipeline'],['names','names'],['no leaks','leak']]],['l','Columns','columns',[['ColumnTransformer','ct'],['typical errors','mistakes'],['FeatureUnion','union'],['the usual whole','full']]],['r','Rare classes','imbalance',[['the problem','rare'],['class weights','weights'],['sampling','sampling']]],['r','Read the code','practice',[['what does it print','prints'],['raw table to input','p-shape']]]]]};
