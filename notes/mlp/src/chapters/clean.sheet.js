const mem={fit:'Learn from train, apply to all.',load:'load is small, fetch is downloaded, make is invented.',simple:'One value for each column, learned in training.',knn:'Similar rows lend their value.',why:'Distances and gradients need scales. Trees do not.',scalers:'Standard: mean and sigma. MinMax: ends. MaxAbs: largest size. Robust: quartiles.'};
module.exports={mem,sheet:[['The interface',[
 ['fit and transform','every preprocessing step','\\text{train: }\\texttt{fit\\_transform}\\quad\\text{test: }\\texttt{transform}','fit','fit'],
 ['Practice data','trying things out','\\texttt{load\\_*},\\ \\texttt{fetch\\_*},\\ \\texttt{make\\_*}','load','load']]],
['Missing values',[
 ['SimpleImputer','one value for each column','\\text{mean},\\ \\text{median},\\ \\text{most frequent},\\ \\text{constant}','simple','simple'],
 ['KNNImputer','related columns','d=\\sqrt{\\tfrac{\\text{all}}{\\text{present}}\\sum(x_j-y_j)^2}','knn','knn']]],
['Scaling',[
 ['StandardScaler','most models','\\frac{x-\\bar x}{\\sigma},\\ \\sigma\\text{ with }n','scalers','four'],
 ['MinMaxScaler','fixed range','a+(b-a)\\frac{x-\\min}{\\max-\\min}','scalers','four'],
 ['MaxAbsScaler','sparse data','\\frac{x}{\\max|x|}','scalers','four'],
 ['RobustScaler','outliers','\\frac{x-\\text{median}}{Q_3-Q_1}','scalers','four'],
 ['Is scaling needed?','before training','\\text{KNN, SVM, K-means, PCA: yes}\\quad\\text{trees: no}','why','why']]]],
mistakes:['Calling fit_transform on the test data.','Dividing by n minus 1 in StandardScaler.','Believing that scaled test values must lie between 0 and 1.','Filling categories with the mean.','Scaling before splitting.'],
map:['Clean numbers',[['l','The interface','api',[['fit and transform','fit'],['practice data','load']]],['l','Missing values','missing',[['one value','simple'],['neighbours','knn'],['flags','flag']]],['r','Scaling','scale',[['who needs it','why'],['four scalers','four'],['own function','func']]],['r','Read the code','practice',[['what does it print','prints'],['impute, then scale','p-chain']]]]]};
