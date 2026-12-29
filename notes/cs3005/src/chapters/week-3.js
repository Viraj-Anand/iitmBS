tracer('d-prec',[
 ['A',['8 - 2 * 3 + 4 / 2','8 -   6   + 4 / 2','8 -   6   +   2','    2     +   2','          4'],
  [[0,{'2*3':'?','4/2':'?'},'* and / come before + and -, from left to right.','* aur / pehle, + aur - baad mein.'],[1,{'2*3':6,'4/2':'?'},'First 2 * 3.','Pehle 2 * 3.'],[2,{'2*3':6,'4/2':2},'Then 4 / 2.','Phir 4 / 2.'],[3,{'8-6':2},'Now + and - from the left.','Ab + aur - baayein se.'],[4,{result:4},'Result 4.','Result 4.']]],
 ['B',['int a = 4, b = 4, c = 4;','a *= b += c -= 1;'],
  [[0,{a:4,b:4,c:4},'All start at 4.','Sab 4 se shuru.'],[1,{a:4,b:4,c:3},'Assignments group from the right: first c -= 1.','Assignment daayein se: pehle c -= 1.'],[1,{a:4,b:7,c:3},'Then b += 3.','Phir b += 3.'],[1,{a:28,b:7,c:3},'Then a *= 7.','Phir a *= 7.']]]]);
tracer('d-short',[
 ['logic',['int x = 0, y = 5, r;','r = x && ++y;','r = x++ || ++y;'],
  [[0,{x:0,y:5,r:'?'},'Start.','Shuruaat.'],[1,{x:0,y:5,r:0},'x is 0, so && is already false. ++y is not run.','x = 0, isliye && pehle hi false. ++y chalta hi nahi.'],[2,{x:1,y:6,r:1},'x++ gives the old 0 (false), so OR must check the right side. y becomes 6.','x++ purana 0 (false) deta hai, isliye OR daayein check karta hai. y = 6.']]],
 ['?:',['int a = 12, b = 7, c = 9, m;','m = a > b ? (a > c ? a : c)','          : (b > c ? b : c);'],
  [[0,{a:12,b:7,c:9,m:'?'},'Find which branch is chosen.','Dekho kaunsi shaakh chuni jaati hai.'],[1,{a:12,b:7,c:9,m:'?'},'a > b is true: only the first bracket is evaluated.','a > b true: sirf pehla bracket chalta hai.'],[1,{a:12,b:7,c:9,m:12},'a > c is true, so m = a.','a > c true, m = a.']]]]);
sorter('d-name',['valid','invalid'],[
 ['_count','_count',0,'An underscore may come first.','Underscore shuru mein chalta hai.'],['2nd_value','2nd_value',1,'A name cannot start with a digit.','Naam digit se shuru nahi hota.'],['total-marks','total-marks',1,'The minus sign is an operator.','Minus operator hai.'],['Int','Int',0,'Names are case sensitive, so this is not the keyword int.','Case alag hai, ye keyword int nahi.'],['float','float',1,'It is a keyword.','Ye keyword hai.'],['my_var2','my_var2',0,'Letters, digits and underscore are fine.','Letters, digits, underscore theek.']]);
