const mem={onehot:'One column for each value, in sorted order.',unknown:'New value: error by default, zeros with ignore.',ordinal:'Numbers only if there is an order, and set it yourself.',labels:'Label for y, OneHot and Ordinal for X.',poly:'m plus d choose d, with the constant.',iqr:'One and a half boxes beyond the box.'};
module.exports={mem,sheet:[['Categories',[
 ['OneHotEncoder','values without order','\\text{columns}=\\sum k\\quad\\texttt{drop}\\text{: }\\sum(k-1)','onehot','onehot'],
 ['Unknown value','new data','\\texttt{handle\\_unknown="ignore"}\\to 0,0,0','unknown','unknown'],
 ['OrdinalEncoder','values with an order','\\texttt{categories=[["S","M","L"]]}','ordinal','ordinal'],
 ['Encoders for the target','classes and labels','\\text{LabelEncoder, LabelBinarizer, MultiLabelBinarizer}','labels','labels']]],
['New features',[
 ['PolynomialFeatures','curves with linear models','\\binom{m+d}{d}','poly','poly'],
 ['Outlier borders','cleaning numbers','Q_1-1.5\\,\\text{IQR},\\ Q_3+1.5\\,\\text{IQR}','iqr','iqr']]]],
mistakes:['Encoding cities as 0, 1, 2 for a linear model.','Trusting the alphabetical order of OrdinalEncoder.','Forgetting that drop removes one column for each feature.','Forgetting the constant in PolynomialFeatures.','Deleting outliers from the test set.'],
map:['Encode',[['l','Categories','cats',[['one-hot','onehot'],['unknown values','unknown'],['ordinal','ordinal'],['the target','labels']]],['l','New features','new',[['polynomials','poly'],['bins','bins'],['dictionaries','dict']]],['r','Outliers','outliers',[['quartile rule','iqr'],['what to do','what']]],['r','Read the code','practice',[['what does it print','prints'],['share of zeros','p-zeros']]]]]};
