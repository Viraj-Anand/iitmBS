module.exports={mem:{rec:'[[Base case, smaller input, then unwind. ~~ Base case, chhota input, phir wapsi.]]',value:'[[The function gets copies. ~~ Function ko copy milti hai.]]',scope:'[[static remembers, inner hides outer. ~~ static yaad rakhta hai, andar wala bahar ko chhupata hai.]]'},
sheet:[['[[Functions ~~ Functions]]',[
['Recursion','[[self similar problems ~~ khud jaisi problem]]','=base case + call on a smaller input','rec','recursion'],
['Factorial','[[standard example ~~ aam misaal]]','f(n)=n\\,f(n-1),\\ f(0)=1','rec','recursion'],
['Call by value','[[every call ~~ har call]]','=parameters are copies','value','pass'],
['static local','[[memory across calls ~~ calls ke beech yaad]]','=initialised once, default 0','scope','scope'],
['Prototype','[[use before definition ~~ definition se pehle use]]','=int f(int);','[[Types only, no body. ~~ Sirf types, body nahi.]]','declare']]]],
mistakes:['[[Expecting a function to change the variable passed as a plain int. ~~ Saade int se pass variable ke badalne ki umeed.]]','[[Resetting a static variable on every call while tracing. ~~ Trace karte waqt static ko har call par reset karna.]]','[[Printing in the wrong order for statements placed after the recursive call. ~~ Recursive call ke baad wale print ka kram ulta na karna.]]']};
