module.exports={mem:{sdd:'[[Synthesized: from children, bottom-up. Inherited: from parent/siblings, top-down or sideways. ~~ Synthesized: children se, bottom-up. Inherited: parent/siblings se, top-down ya sideways.]]',types:'[[Widening (int to float) is implicit; narrowing (float to int) needs an explicit cast. ~~ Widening (int se float) implicit hai; narrowing (float se int) explicit cast chahiye.]]'},
sheet:[['[[SDDs and type checking ~~ SDDs aur type checking]]',[
['Synthesized attribute','[[bottom-up ~~ bottom-up]]','=f(\\text{children})','sdd','sdd'],
['Inherited attribute','[[top-down/sideways ~~ top-down/sideways]]','=f(\\text{parent, siblings})','sdd','sdd'],
['S-attributed','[[only synthesized ~~ sirf synthesized]]','=\\text{evaluable bottom-up}','sdd','sdd'],
['L-attributed','[[+left-dependent inherited ~~ +left-dependent inherited]]','=\\text{evaluable in one L-to-R pass}','sdd','sdd'],
['Widening','[[int\\to float ~~ int\\to float]]','=\\text{implicit, safe}','types','types'],
['Narrowing','[[float\\to int ~~ float\\to int]]','=\\text{needs explicit cast}','types','types']]]],
mistakes:['[[Calling any attribute that is not a leaf\u2019s own token value "inherited" - a synthesized attribute can also come from children deep in the tree, not just leaves. ~~ Kisi bhi attribute ko jo leaf ki apni token value nahi hai "inherited" keh dena - synthesized attribute bhi tree mein gehre children se aa sakta hai, sirf leaves se nahi.]]']};
