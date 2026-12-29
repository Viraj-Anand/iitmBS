const mem={abstract:'[[Abstract: a type, never an object. ~~ Abstract: type banti hai, object nahi.]]',interfaces:'[[Class beats default; two defaults force an override. ~~ Class default par bhaari; do default matlab override zaroori.]]',callbacks:'[[Pass an interface, get called back. ~~ Interface do, wapas call pao.]]',inner:'[[Private class, public interface: controlled access. ~~ Private class, public interface: niyantrit pahunch.]]',iterators:'[[hasNext asks, next moves. ~~ hasNext poochta hai, next aage badhta hai.]]'};
module.exports={mem,sheet:[['Contracts',[
 ['Abstract class','[[partial class ~~ adhoori class]]','=abstract methods, fields, constructors; no new','abstract','abstract'],
 ['Interface','[[promise ~~ vaada]]','=public abstract, default, static; constants','interfaces','interfaces'],
 ['Clash rules','[[same method twice ~~ do baar wahi method]]','=own override, then class, then default; I.super.hi()','interfaces','interfaces'],
 ['Callback','[[report back ~~ wapas khabar]]','=helper holds an interface reference','callbacks','callbacks']]],
 ['Hiding',[
 ['Inner class','[[class in a class ~~ class ke andar class]]','=private class, public interface type outside','inner','inner'],
 ['Iterator','[[walk ~~ chalo]]','=hasNext(), next(), remove(); Iterable for for-each','iterators','iterators']]]],
mistakes:['[[Calling an interface static method through a class or object. ~~ Interface ka static method class ya object se bulana.]]','[[Implementing an interface method without writing public. ~~ Interface method ko bina public likhe banana.]]','[[Calling next twice for one hasNext. ~~ Ek hasNext par do next.]]']};
