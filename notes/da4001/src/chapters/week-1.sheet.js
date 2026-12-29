const mem={
 axis:'[[The axis you name disappears. ~~ Jo axis likha wahi gayab.]]',
 merge:'[[inner: both. left or right: keep that side. outer: everything. cross: all pairs. ~~ inner: dono. left ya right: wo side poori. outer: sab. cross: saari jodiyan.]]'};
module.exports={mem,sheet:[['NumPy',[
 ['Sum','[[along an axis ~~ axis ke saath]]','=A.sum(axis=0 or 1)','axis','numpy'],
 ['Dot product','[[two 1D arrays ~~ do 1D arrays]]','x@y=\\sum_i x_iy_i','[[One number. x * y is an array. ~~ Ek number. x * y array hai.]]','dot']]],
 ['Pandas',[
 ['Merge','[[join on a key ~~ key par jodo]]','=a.merge(b, on="k", how="inner")','merge','merge'],
 ['Pivot','[[long to wide ~~ long se wide]]','=df.pivot(index, columns, values)','[[melt goes back. ~~ melt wapas laata hai.]]','reshape'],
 ['Group','[[summary per key ~~ har key ka summary]]','=df.groupby("k")["v"].mean()','[[Split, apply, combine. ~~ Baanto, lagao, jodo.]]','reshape'],
 ['Row function','[[new column from columns ~~ columns se naya column]]','=df.apply(f, axis=1)','[[map is for one column. ~~ map ek column ke liye.]]','apply']]]],
mistakes:['[[Reading axis=1 as sum of columns. It gives one value per row. ~~ axis=1 ko column sum samajhna. Ye har row ki ek value deta hai.]]','[[Forgetting that NaN comparisons are False. ~~ Ye bhoolna ki NaN comparison False hota hai.]]','[[Using pivot when a key pair repeats. ~~ Key pair dohraye to bhi pivot lagana.]]']};
