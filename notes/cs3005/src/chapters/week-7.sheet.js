module.exports={mem:{arith:'[[arr of i is star of arr plus i. ~~ arr ka i yaani star arr plus i.]]',str:'[[A string needs one byte more than its letters. ~~ String ko letters se ek byte zyada chahiye.]]',init:'[[Missing initialisers become zero. ~~ Chhoote hue initialiser zero ban jaate hain.]]'},
sheet:[['[[Arrays and strings ~~ Arrays aur strings]]',[
['Indexing','[[any element ~~ koi element]]','=arr[i] is *(arr+i)','arith','arith'],
['Address of element','[[type of size s ~~ size s wala type]]','\\text{base}+i\\cdot s','arith','arith'],
['Element count','[[where declared ~~ jahan declare hua]]','=sizeof(a)/sizeof(a[0])','[[Not inside a function that received a pointer. ~~ Pointer lene wale function ke andar nahi.]]','arith'],
['String size','[[n letters ~~ n letters]]','n+1','str','strings'],
['strlen, strcmp','[[string.h ~~ string.h]]','=length before null / 0 if equal','str','strings'],
['Partial initialiser','[[short list ~~ chhoti list]]','=int a[5] = {1,2}; rest 0','init','init']]]],
mistakes:['[[Adding bytes instead of elements to a typed pointer. ~~ Typed pointer mein elements ki jagah bytes jodna.]]','[[Counting the null character in strlen. ~~ strlen mein null character ginna.]]','[[Using == to compare two strings: it compares addresses. ~~ Do strings ko == se compare karna: ye addresses compare karta hai.]]']};
