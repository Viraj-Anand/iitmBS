const mem={program:'[[public static void main: reachable, no object, returns nothing. ~~ public static void main: pahunch mein, bina object, kuch nahi lautata.]]',primitive:'[[Widen freely, cast to narrow. ~~ Widen muft, narrow ke liye cast.]]',strings:'[[== for identity, equals for content. ~~ Pehchaan ke liye ==, content ke liye equals.]]',flow:'[[No break, fall through. ~~ Break nahi to neeche giro.]]',classes:'[[Assigning an object copies the reference. ~~ Object assign matlab reference copy.]]',io:'[[next is a word, nextLine is the rest of the line. ~~ next ek shabd, nextLine bachi line.]]'};
module.exports={mem,sheet:[['Values',[
 ['Entry point','[[where it starts ~~ shuruaat]]','=public static void main(String[] args)','program','program'],
 ['Sizes','[[bytes ~~ bytes]]','=byte 1, short 2, int 4, long 8, float 4, double 8, char 2','primitive','primitive'],
 ['Strings','[[immutable ~~ immutable]]','=length(), charAt(i), equals; StringBuilder to edit','strings','strings'],
 ['Arrays','[[fixed size ~~ tay size]]','=new int[n], a.length, index from 0','strings','strings'],
 ['Loops and switch','[[repeat and choose ~~ dohrao aur chuno]]','=for, for-each, while, do while, switch with break','flow','flow']]],
 ['Objects',[
 ['Constructors','[[set up an object ~~ object taiyaar]]','=no return type; this(…) chains','classes','classes'],
 ['Input','[[read ~~ padho]]','=Scanner: nextInt, next, nextLine','io','io']]]],
mistakes:['[[Comparing strings with ==. ~~ Strings ko == se compare karna.]]','[[Forgetting that int divided by int drops the fraction. ~~ Bhoolna ki int / int fraction gira deta hai.]]','[[Writing a return type on a constructor, which turns it into a method. ~~ Constructor par return type likhna, jisse wo method ban jaata hai.]]']};
