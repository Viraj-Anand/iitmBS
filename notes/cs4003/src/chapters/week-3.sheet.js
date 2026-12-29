module.exports={mem:{tfidf:'[[Frequent here, rare elsewhere. ~~ Yahan zyada, baaki jagah kam.]]',embed:'[[Static one vector, contextual many. ~~ Static ek vector, contextual kai.]]'},
sheet:[['[[Text ~~ Text]]',[
['Pipeline','[[cleaning ~~ safaai]]','=lowercase, strip links, tokenize, stop words, lemmatize','tfidf','pre'],
['TF','[[in one doc ~~ ek doc mein]]','TF=\\frac{\\text{count}}{\\text{words}}','tfidf','tfidf'],
['IDF','[[across docs ~~ sab docs]]','IDF=\\log\\frac{N}{df}','tfidf','tfidf'],
['word2vec','[[static ~~ static]]','=CBOW or skip-gram','embed','embed'],
['BERT','[[contextual ~~ contextual]]','=reads both directions','embed','embed']]]],
mistakes:['[[Forgetting to divide the count by the document length for TF ~~ TF mein document length se bhaag bhoolna]]']};
