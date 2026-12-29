const mem={
 euler:'[[Euler: edges. Look at the odd degrees. ~~ Euler: edges. Odd degrees dekho.]]',
 hamilton:'[[Hamilton: vertices. Dirac is enough, not necessary. ~~ Hamilton: vertices. Dirac kaafi, zaroori nahi.]]',
 shortest:'[[Nearest first, then improve the neighbours. ~~ Sabse paas pehle, phir padosi behtar.]]',
 colour:'[[Neighbours differ. Odd cycle: three. ~~ Padosi alag. Odd cycle: teen.]]'};
module.exports={mem,sheet:[['[[Tours and colours ~~ Tours aur rang]]',[
 ['Euler circuit','[[connected ~~ connected]]','=all degrees even','euler','euler'],
 ['Euler path','[[connected ~~ connected]]','=exactly two odd degrees','euler','euler'],
 ['Dirac','n ≥ 3','\\deg(v)\\ge n/2','hamilton','hamilton'],
 ['Dijkstra','w ≥ 0','d(v)=\\min(d(v),d(u)+w)','shortest','shortest'],
 ['Euler formula','[[planar ~~ planar]]','v-e+r=2','colour','colour'],
 ['Planar bound','v ≥ 3','e\\le3v-6','colour','colour']]]],
mistakes:['[[Mixing up Euler (edges) and Hamilton (vertices). ~~ Euler (edges) aur Hamilton (vertices) mila dena.]]','[[Reading Dirac backwards. ~~ Dirac ko ulta padhna.]]','[[Forgetting the outer region. ~~ Bahar wala region bhoolna.]]']};
