module.exports={mem:{prec:'[[Postfix, unary, multiply, add, compare, and, or, ternary, assign. ~~ Postfix, unary, guna, jod, tulna, and, or, ternary, assign.]]',incr:'[[Post: use then add. Pre: add then use. ~~ Post: pehle use phir jodo. Pre: pehle jodo phir use.]]',short:'[[What is not needed is not run. ~~ Jiski zaroorat nahi wo chalta nahi.]]'},
sheet:[['[[Operators ~~ Operators]]',[
['Precedence','[[mixed expressions ~~ mile-jule expression]]','=postfix, unary, * / %, + -, relational, equality, AND, OR, ?:, assign','prec','precedence'],
['Integer division','[[two ints ~~ do int]]','=7/2 is 3, 7%2 is 1','[[The fraction is dropped. ~~ Dashamlav hat jaata hai.]]','precedence'],
['x++ and ++x','[[increment ~~ increment]]','=old value / new value','incr','incr'],
['AND and OR','[[conditions ~~ conditions]]','=stop at the first decisive operand','short','logic'],
['Ternary','[[choose one of two ~~ do mein se ek]]','=c ? x : y','[[Groups from the right. ~~ Daayein se group.]]','logic'],
['Names','[[identifiers ~~ identifiers]]','=letters, digits, _ ; no leading digit, no keyword','[[Case sensitive. ~~ Case alag.]]','names']]]],
mistakes:['[[Using = where == was meant: the assigned value becomes the condition. ~~ == ki jagah = likhna: assign hui value hi condition ban jaati hai.]]','[[Expecting a fraction from the division of two integers. ~~ Do integers ke bhaag se dashamlav ki umeed.]]','[[Applying ++ on a side that short circuit never reaches. ~~ Short circuit se skip hue hisse ka ++ laga dena.]]']};
