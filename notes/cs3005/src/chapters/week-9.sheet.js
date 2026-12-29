module.exports={mem:{grid:'[[Row first: skip i full rows, then j. ~~ Pehle rows: i poori rows chhodo, phir j.]]',alloc:'[[Every malloc needs its free. ~~ Har malloc ko apna free chahiye.]]',seg:'[[Locals on the stack, requests on the heap. ~~ Local stack par, maangi hui cheez heap par.]]'},
sheet:[['[[Memory ~~ Memory]]',[
['Row-major position','[[C arrays with C columns ~~ C columns wale arrays]]','i\\cdot C+j','grid','grid'],
['Column-major position','[[R rows ~~ R rows]]','j\\cdot R+i','grid','grid'],
['malloc','[[n items ~~ n items]]','=malloc(n * sizeof(T))','alloc','alloc'],
['calloc','[[zeroed memory ~~ zero wali memory]]','=calloc(n, sizeof(T))','alloc','alloc'],
['free','[[release ~~ chhodo]]','=rows first, then the row pointers','alloc','alloc'],
['Segments','[[where data lives ~~ data kahan]]','=text, data, heap, stack','seg','segments']]]],
mistakes:['[[Writing malloc(n) when n ints need n times sizeof(int) bytes. ~~ n ints ke liye sizeof(int) se guna na karna.]]','[[Using the number of rows instead of the number of columns in the row-major formula. ~~ Row-major formula mein columns ki jagah rows lagana.]]','[[Freeing the array of row pointers first and losing the rows. ~~ Pehle row pointers free karke rows kho dena.]]']};
