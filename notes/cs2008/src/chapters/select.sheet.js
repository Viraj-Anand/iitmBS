const mem={ways:'Filter scores, wrapper tries, embedded asks the model, PCA mixes.',variance:'No change, no news. p times 1 minus p.',kbest:'f for lines, mutual information for curves, chi2 for counts.',sfs:'Try every one left, keep the best, repeat.',pca:'First axis: widest spread. Next: at right angles.',ratio:'Add the shares until it is enough. Scale first.'};
module.exports={mem,sheet:[['Select',[
 ['Three ways to select','too many features','\\text{filter}\\ \\vert\\ \\text{wrapper}\\ \\vert\\ \\text{embedded}','ways','why'],
 ['VarianceThreshold','columns that hardly change','p(1-p)\\text{ for yes/no}','variance','variance'],
 ['SelectKBest','quick scores','\\texttt{f\\_classif},\\ \\texttt{f\\_regression},\\ \\texttt{chi2}','kbest','kbest'],
 ['Sequential selection','small number of features','\\big(m+\\dots+(m-k+1)\\big)\\cdot\\text{folds}','sfs','sfs']]],
['Project',[
 ['PCA','many related columns','\\text{directions of largest variance}','pca','idea'],
 ['Number of components','choosing k','\\sum_{i\\le k}\\lambda_i\\big/\\sum_j\\lambda_j\\ge\\text{goal}','ratio','ratio']]]],
mistakes:['Selecting features on all data before cross-validation.','Running PCA on columns with different units.','Thinking that PCA keeps original columns.','Using VarianceThreshold after StandardScaler.','Using chi2 with negative values.'],
map:['Fewer features',[['l','Filter','filter',[['variance','variance'],['best k','kbest']]],['l','With a model','wrapper',[['RFE','rfe'],['sequential','sfs'],['from a model','frommodel']]],['r','PCA','pca',[['the idea','idea'],['how many','ratio']]],['r','Read the code','practice',[['what does it print','prints'],['enough components','p-ratio']]]]]};
