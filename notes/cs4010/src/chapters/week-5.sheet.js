module.exports={mem:{route:'[[get one method, all every method, use prefix. ~~ get ek, all sab, use prefix.]]',mw:'[[Respond or next, never neither. ~~ Jawab ya next, dono me se ek.]]',err:'[[Four arguments, placed last. ~~ Chaar argument, aakhir mein.]]'},
sheet:[['Express',[
['app.all','[[methods ~~ methods]]','=every method','route','route'],
['app.use','[[prefix ~~ prefix]]','=all methods, path prefix','route','route'],
['params, query','[[inputs ~~ inputs]]','=/u/:id and ?page=2','route','route'],
['next()','[[chain ~~ chain]]','=passes control on','mw','mw'],
['Error handler','[[last ~~ aakhri]]','=(err, req, res, next)','err','err']]]],
mistakes:['[[Sending a response and then calling next, which sends twice ~~ Jawab ke baad next bulakar do baar bhejna]]']};
