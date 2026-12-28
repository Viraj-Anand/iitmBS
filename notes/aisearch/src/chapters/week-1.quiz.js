module.exports=({group,num,mcq,multiq,mc})=>{

mc('first','[[Which of these is the best example of an AI agent, by the course\'s four properties (persistent, autonomous, proactive, goal-directed)? ~~ In mein se kaunsa course ki 4 properties (persistent, autonomous, proactive, goal-directed) ke hisaab se best AI agent ka example hai?]]',[
 ['[[A GPS app that keeps running, picks a route itself, and works toward reaching your destination ~~ Ek GPS app jo chalta rehta hai, khud route choose karta hai, aur aapki destination tak pahunchne ki taraf kaam karta hai]]',1,'[[Right \u2014 it is persistent, autonomous, proactive and goal-directed, all four at once. ~~ Sahi \u2014 yeh persistent, autonomous, proactive aur goal-directed, chaaron ek saath hai.]]'],
 ['[[A calculator that adds two numbers you type in and stops ~~ Ek calculator jo 2 numbers add karta hai jo aap type karte ho aur ruk jaata hai]]',0,'[[A one-shot calculation that stops after one task isn\'t persistent or proactive \u2014 it only reacts once. ~~ Ek-baar ka calculation jo ek task ke baad ruk jaaye woh persistent ya proactive nahi hai \u2014 yeh sirf ek baar react karta hai.]]'],
 ['[[A printed map of a city ~~ Ek city ka printed map]]',0,'[[A static map doesn\'t sense or act at all \u2014 it has none of the four agent properties. ~~ Ek static map sense ya act bilkul nahi karta \u2014 ismein 4 mein se koi bhi agent property nahi hai.]]']
],
'[[Check the GPS app against all four properties one by one: does it keep running, decide itself, act toward a goal without being told each step? ~~ GPS app ko chaaron properties se ek-ek karke check karo: kya yeh chalta rehta hai, khud decide karta hai, har step bataye bina goal ki taraf act karta hai?]]',
'[[The GPS app senses location, decides routes autonomously, keeps working toward the destination, and runs continuously \u2014 all four agent properties. ~~ GPS app location sense karta hai, routes khud decide karta hai, destination ki taraf kaam karta rehta hai, aur continuously chalta hai \u2014 chaaron agent properties.]]');

group('[[State-space representation ~~ State-space representation]]');

mcq('State space terms','statespace','[[In the Agra-to-Delhi route example, what does "operator" refer to? ~~ Agra-to-Delhi route example mein, "operator" kis cheez ko refer karta hai?]]',[
 ['[[An action that moves you from one city (state) to the next ~~ Ek action jo aapko ek city (state) se doosri mein le jaata hai]]',1,'[[Right \u2014 an operator is the action that transforms one state into another, like driving one road segment. ~~ Sahi \u2014 operator woh action hai jo ek state ko doosri mein badalta hai, jaise ek road segment drive karna.]]'],
 ['[[The total cost of the whole route ~~ Poore route ki total cost]]',0,'[[The total cost is the path cost, which is the sum over operators \u2014 not the operator itself. ~~ Total cost path cost hai, jo operators ka sum hai \u2014 operator khud nahi.]]'],
 ['[[The destination city, Delhi ~~ Destination city, Delhi]]',0,'[[Delhi is the goal state, not an operator \u2014 operators are the moves between states. ~~ Delhi goal state hai, operator nahi \u2014 operators states ke beech ke moves hain.]]']
],
'[[An operator is a verb (an action), while a state is a noun (a snapshot/place). ~~ Operator ek verb hai (ek action), jabki state ek noun hai (ek snapshot/jagah).]]',
'[[An operator is the action connecting two states, such as driving from Mathura to Palwal \u2014 states are the cities, the operator is the move between them. ~~ Operator do states ko jodne wala action hai, jaise Mathura se Palwal drive karna \u2014 states cities hain, operator unke beech ka move hai.]]');

mcq('g and h','statespace','[[For a node N partway along a route, what does g(N) represent? ~~ Route mein beech mein kisi node N ke liye, g(N) kya represent karta hai?]]',[
 ['[[The actual cost already travelled from the start to N ~~ Start se N tak ka actual cost jo already travel ho chuka hai]]',1,'[[Right \u2014 g(N) is the real, already-incurred cost from the initial state to N. ~~ Sahi \u2014 g(N) initial state se N tak ka real, already-incurred cost hai.]]'],
 ['[[An estimated cost from N to the goal ~~ N se goal tak ka ek estimated cost]]',0,'[[That\'s h(N), the heuristic estimate, not g(N), which is the actual cost so far. ~~ Woh h(N) hai, heuristic estimate, g(N) nahi, jo ab tak ka actual cost hai.]]'],
 ['[[The total number of cities in the route ~~ Route mein cities ki total sankhya]]',0,'[[Neither g nor h counts cities \u2014 both are costs, not counts of states. ~~ g ya h koi bhi cities count nahi karta \u2014 dono costs hain, states ki counts nahi.]]']
],
'[[g is for the ground already covered; h is a guess about what\'s still ahead. ~~ g woh ground hai jo already cover ho chuka hai; h abhi aage kya hai uska ek guess hai.]]',
'[[g(N) is the real cost already paid from the start to N; h(N), covered from week 3, is an estimate of what remains. ~~ g(N) start se N tak ka real cost hai jo already pay ho chuka hai; h(N), jo week 3 se aayega, baaki bache hue ka ek estimate hai.]]');

};
