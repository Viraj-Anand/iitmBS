/* build a bag of words */
(()=>{
  let a='The cat sat on the mat',b='A cat, a dog and a bird',n=1;const m=say(),h=el('tr'),t=el('tbody');
  const tok=s=>(s.toLowerCase().match(/[\p{L}\p{N}_]{2,}/gu)||[]),gr=w=>n===1?w:[...w,...w.slice(1).map((x,i)=>w[i]+' '+x)];
  function draw(){const G=[gr(tok(a)),gr(tok(b))],V=[...new Set(G.flat())].sort();h.replaceChildren(el('th',{text:'text'}),...V.map(v=>el('th',{text:v})));t.replaceChildren(...G.map((g,i)=>el('tr',{},el('th',{text:i+1}),...V.map(v=>{const c=g.filter(x=>x===v).length;return el('td',{text:c,style:c?'font-weight:700':'opacity:.4'})}))));m.textContent=V.length?`${V.length} columns, ${G.flat().length} words counted. Words with one letter are missing.`:'No word with two or more letters: scikit-learn stops with the message "empty vocabulary".'}
  const box=(v,f,l)=>{const x=el('input',{type:'text',value:v,'aria-label':l,style:'width:100%;box-sizing:border-box;font:inherit;padding:.5rem .7rem;border:1px solid var(--rule);border-radius:8px;background:var(--bg);color:var(--fg);margin:.25rem 0'});x.addEventListener('input',()=>{f(x.value);draw()});return x};
  body('d-bag').append(box(a,v=>a=v,'Text 1'),box(b,v=>b=v,'Text 2'),row(choice('Columns',[['words',1],['words and pairs',2]],n,v=>{n=v;draw()})),el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},h),t)),m);draw();
})();
/* idf */
(()=>{
  let d=1;const n=100,W=620,pic=svg(W,220,'Weight of a word by the number of texts with it'),m=say(),f=x=>Math.log(101/(1+x))+1,X=v=>46+v*5.6,Y=v=>190-(v-0)*33;
  function draw(){let p='';for(let x=1;x<=100;x++)p+=(p?'L':'M')+X(x)+' '+Y(f(x)).toFixed(1);pic.replaceChildren(S('path',{d:`M46 10V190H612`,class:'axis'}),S('path',{d:`M46 ${Y(1)}H612`,class:'c-truth'}),S('path',{d:p,class:'c-b'}),S('circle',{cx:X(d),cy:Y(f(d)),r:7,class:'f-o'}),S('text',{x:610,y:212,class:'lab','text-anchor':'end'},'texts with the word, of 100'));[1,3,5].forEach(v=>pic.append(S('text',{x:38,y:Y(v)+5,class:'tick','text-anchor':'end'},v)));m.textContent=`In ${d} of 100 texts: weight ${f(d).toFixed(2)}. `+(d===100?'A word in every text keeps the weight 1. It does not become 0 in scikit-learn.':d<5?'A rare word counts several times as much as a frequent one.':'')}
  body('d-idf').append(pic,slider('Texts with the word',1,100,1,d,v=>v,v=>{d=v;draw()}),m);draw();
})();
trace('d-t1',[
{n:'Columns',c:`from sklearn.feature_extraction.text import CountVectorizer
v = CountVectorizer()
X = v.fit_transform(['I am here', 'Here I am, I am!'])
print(v.get_feature_names_out().tolist(), X.toarray().tolist())`,o:[["['am', 'here'] [[1, 1], [2, 1]]",1,'I has only one letter and disappears.'],["['am', 'here', 'i'] [[1, 1, 1], [2, 1, 2]]",0,'Words with one letter are dropped.'],["['here', 'am'] [[1, 1], [1, 2]]",0,'The columns are in alphabetical order.'],["['am', 'here'] [[1, 1], [1, 1]]",0,'The words are counted. Only binary=True gives 0 and 1.']],s:['Small letters, single letters dropped: am, here.','Text 1: am once, here once.','Text 2: am twice, here once.']},
{n:'New words',c:`from sklearn.feature_extraction.text import CountVectorizer
v = CountVectorizer().fit(['green tea', 'black tea'])
print(v.transform(['green green apple tea']).toarray().tolist())`,o:[['[[0, 2, 1]]',1,'black, green, tea. apple is not known.'],['[[1, 0, 2, 1]]',0,'New words do not get a column in transform.'],['[[2, 0, 1]]',0,'The columns are black, green, tea.'],['[[0, 1, 1]]',0,'green occurs twice.']],s:['Word list from fit: black, green, tea.','green 2, tea 1, black 0.','apple is left out without a message.']},
{n:'min_df',c:`from sklearn.feature_extraction.text import CountVectorizer
T = ['sun sun sun', 'sun rain', 'rain wind']
print(CountVectorizer(min_df=2).fit(T).get_feature_names_out().tolist())`,o:[["['rain', 'sun']",1,'Both are in two texts.'],["['sun']",0,'rain is in two texts as well.'],["['rain', 'sun', 'wind']",0,'wind is in only one text.'],["['rain']",0,'sun is in texts 1 and 2.']],s:['min_df counts texts, not occurrences.','sun: texts 1 and 2. rain: texts 2 and 3. wind: text 3.','Two remain.']},
{n:'Highest weight',c:`from sklearn.feature_extraction.text import TfidfVectorizer
T = ['data model', 'data chart', 'data model error']
t = TfidfVectorizer().fit(T)
print(t.get_feature_names_out()[t.idf_.argmin()], t.idf_.min())`,o:[['data 1.0',1,'It is in every text: ln(4/4) + 1 = 1.'],['data 0.0',0,'scikit-learn adds 1, so the weight does not vanish.'],['chart 1.0',0,'argmin looks for the smallest weight, that is the most frequent word.'],['model 1.0',0,'model is missing in the second text.']],s:['The most frequent word has the smallest weight: data, in 3 of 3 texts.','ln((1 + 3)/(1 + 3)) + 1 = 0 + 1 = 1.0.']},
{n:'A character trap',c:`from sklearn.feature_extraction.text import CountVectorizer
v = CountVectorizer(stop_words=['is', 'the'], lowercase=False)
v.fit(['The sky is blue', 'the sea is Blue'])
print(len(v.vocabulary_))`,o:[['5',1,'The, sky, blue, sea, Blue.'],['3',0,'Without small letters, blue and Blue are different, and The is not the.'],['4',0,'The with a capital letter is not in the list of stop words.'],['7',0,'is and the are dropped.']],s:['lowercase=False: The and the differ, blue and Blue differ.','Dropped: is, the.','Left: Blue, The, blue, sea, sky.']},
]);
