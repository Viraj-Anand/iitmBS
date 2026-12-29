(()=>{
  const code=`1 static void main() {\n2   int a = 5;\n3   Box b = new Box();\n4   first(b);\n5 }\n6 static void first(Box p) {\n7   int c = 2;\n8   second(c);\n9 }\n10 static void second(int d) {\n11   d++;\n12 }`;
  const S=()=>[
    ['Line 3: main has a and b on the stack. The Box is on the heap.','Line 3: main ke a aur b stack par. Box heap par.',[['main','a = 5, b → Box']]],
    ['Line 7: first is called. Its record sits above main. p points to the same Box. a is alive but out of scope here.','Line 7: first call hua. Uska record main ke upar. p usi Box ko dekhta hai. a zinda hai par yahan scope mein nahi.',[['first','p → Box, c = 2'],['main','a = 5, b → Box']]],
    ['Line 11: second is running. d is its own copy of c.','Line 11: second chal raha hai. d, c ki apni copy hai.',[['second','d = 3'],['first','p → Box, c = 2'],['main','a = 5, b → Box']]],
    ['Line 9: second returned, so d is gone. c is still 2.','Line 9: second laut gaya, d khatam. c abhi bhi 2.',[['first','p → Box, c = 2'],['main','a = 5, b → Box']]],
    ['Line 5: only main is left. The Box is still reachable through b.','Line 5: sirf main bacha. Box abhi bhi b se pahunch mein.',[['main','a = 5, b → Box']]]
  ].map(([en,hi,f])=>[en,hi,tbl([L('frame (top first)','frame (upar wala pehle)'),L('variables','variables')],f)]);
  body('d-stack').append(pre(code));stepper(body('d-stack'),S);
})();
sorter('d-sort',[['Abstraction'],['Encapsulation'],['Inheritance'],['Dynamic lookup']],[
 ['A driver uses the pedals without knowing how the engine burns fuel.','Driver pedal chalata hai, engine kaise jalta hai jaane bina.',0,'Only what it does is shown.','Sirf kaam dikhaya gaya.'],
 ['balance is private and only deposit and withdraw may change it.','balance private hai, sirf deposit aur withdraw badal sakte hain.',1,'Data is guarded by methods.','Data ki raksha methods karte hain.'],
 ['SavingsAccount is written by extending Account and adding interest.','SavingsAccount, Account ko extend karke interest jodta hai.',2,'An implementation is reused.','Implementation dobara use hua.'],
 ['shape.draw() draws a circle or a square depending on the object at run time.','shape.draw() object ke hisaab se circle ya square banata hai.',3,'The choice is made at run time.','Faisla run time par hua.'],
 ['A queue offers add and remove; an array or a linked list may be underneath.','Queue add aur remove deti hai; neeche array ho ya linked list.',0,'The inside is hidden behind the interface.','Andar ki baat interface ke peeche hai.']]);
