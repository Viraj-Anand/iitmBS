module.exports={mem:{struct:'[[Variable takes a dot, pointer takes an arrow. ~~ Variable ko dot, pointer ko arrow.]]',enum:'[[Previous plus one. ~~ Pichhla plus ek.]]',union:'[[Union shares, struct separates. ~~ Union baantta hai, struct alag rakhta hai.]]',typedef:'[[A new name, not a new type. ~~ Naya naam, naya type nahi.]]'},
sheet:[['[[User types ~~ User types]]',[
['Member of a variable','[[struct value ~~ struct value]]','=s.x','struct','structs'],
['Member via pointer','[[struct pointer ~~ struct pointer]]','=p->x is (*p).x','struct','structs'],
['enum','[[named integers ~~ naam wale integers]]','=start 0, then +1','enum','enums'],
['union','[[one value at a time ~~ ek waqt ek value]]','=size of the largest member','union','unions'],
['typedef','[[short names ~~ chhote naam]]','=typedef old new;','typedef','typedef']]]],
mistakes:['[[Using a dot on a pointer or an arrow on a plain struct. ~~ Pointer par dot ya saade struct par arrow lagana.]]','[[Expecting a function that receives a struct by value to change the original. ~~ Value se struct lene wale function se asli badalne ki umeed.]]','[[Reading a union member after writing a different one and expecting the old value. ~~ Union mein doosra member likhne ke baad purani value ki umeed.]]']};
