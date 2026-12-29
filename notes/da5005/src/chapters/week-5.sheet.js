const mem={
 tfidf:'[[Frequent here, rare elsewhere. ~~ Yahan zyada, bahar kam.]]',
 ngram:'[[Pair count over first word count. ~~ Jodi count bataa pehle shabd ka count.]]',
 embed:'[[Similar context, similar vector; FastText uses subwords. ~~ Milta context, milta vector; FastText subwords.]]',
 mt:'[[Rules, statistics, then neural. ~~ Niyam, statistics, phir neural.]]'};
module.exports={mem,sheet:[['Meaning',[
 ['TF-IDF','[[keywords ~~ keywords]]','tf\\cdot\\log(N/df)','tfidf','tfidf'],
 ['Bigram','[[next word ~~ agla shabd]]','c(w_1w_2)/c(w_1)','ngram','ngram'],
 ['Cosine','[[similarity ~~ similarity]]','\\dfrac{u\\cdot v}{\\|u\\|\\|v\\|}','embed','embed'],
 ['MT','[[translation ~~ translation]]','=rule based, statistical, neural','mt','mt']]]],
mistakes:['[[Using df as the count of occurrences. ~~ df ko occurrences ki ginti maanna.]]','[[Forgetting to divide by norms in cosine. ~~ Cosine mein norms se bhaag bhoolna.]]','[[Calling Word2Vec contextual. ~~ Word2Vec ko contextual kehna.]]']};
