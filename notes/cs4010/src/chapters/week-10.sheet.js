module.exports={mem:{state:'[[Snapshot; use updater form. ~~ Snapshot; updater form.]]',effect:'[[No array every time, empty array once. ~~ Array nahi har baar, khali array ek baar.]]',cond:'[[Stable keys, hooks at top. ~~ Sthir key, hooks upar.]]'},
sheet:[['Hooks',[
['useState','[[memory ~~ yaad]]','=value and setter','state','state'],
['Updater','[[latest ~~ latest]]','=setN(c => c + 1)','state','state'],
['useEffect','[[sync outside ~~ bahar se taal]]','=deps decide when','effect','effect'],
['Cleanup','[[stop ~~ roko]]','=return a function','effect','effect'],
['key','[[lists ~~ list]]','=stable id','cond','cond']]]],
mistakes:['[[Reading state right after setting it ~~ Set karte hi state padhna]]']};
