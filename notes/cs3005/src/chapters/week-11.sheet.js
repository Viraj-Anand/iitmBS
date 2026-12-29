module.exports={mem:{macro:'[[Macros paste text: bracket everything. ~~ Macro text chipkata hai: sab par bracket.]]',ops:'[[One hash makes a string, two hashes glue. ~~ Ek hash string banata hai, do hash jodte hain.]]'},
sheet:[['Preprocessor',[
['Function like macro','[[short code ~~ chhota code]]','=#define SQ(x) ((x)*(x))','macro','macros'],
['Stringify','[[argument to text ~~ argument se text]]','=#x','ops','ops'],
['Token paste','[[make a name ~~ naam banao]]','=a ## b','ops','ops'],
['Conditional','[[choose lines ~~ lines chuno]]','=#ifdef, #ifndef, #else, #endif','[[Decided before compiling. ~~ Compile se pehle tay.]]','ops'],
['Build stages','[[source to program ~~ source se program]]','=preprocess, compile, assemble, link','[[Macros go in the first stage. ~~ Macros pehle stage mein.]]','build']]]],
mistakes:['[[Computing the macro argument before substituting it. ~~ Substitute karne se pehle argument compute kar dena.]]','[[Putting a semicolon at the end of a #define. ~~ #define ke ant mein semicolon lagana.]]','[[Reading #ifdef as a test of the value, when it only asks whether the name is defined. ~~ #ifdef ko value ka test samajhna, jabki wo sirf defined hona poochhta hai.]]']};
