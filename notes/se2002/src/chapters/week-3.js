sorter("d-status",[["Use the data","Data use karo"],["Wait and retry","Ruko aur dobara"],["Fix the request","Request theek karo"]],[
 ["200 with a JSON body","200 aur JSON body",0,"the call succeeded.","call safal."],
 ["429 Too Many Requests","429 Too Many Requests",1,"slow down and try later.","dheere karo, baad mein."],
 ["400 Bad Request","400 Bad Request",2,"sending the same thing again fails again.","wahi dobara bhejoge to phir fail."],
 ["503 Service Unavailable","503 Service Unavailable",1,"the server may recover.","server theek ho sakta hai."],
 ["401 Unauthorised","401 Unauthorised",2,"add or correct the credentials.","credential jodo ya theek karo."]]);
panel("d-select",[["s","selector",[["li",0],[".price",1],["#top",2],["li a",3]],0]],({s})=>{const R=[["Pen Rs 10","Book Rs 90","Contact"],["Rs 10","Rs 90"],["Shop"],["Pen","Book"]][s];
 return[[el("pre",{text:"<h1 id=\"top\">Shop</h1>\n<ul>\n <li><a>Pen</a> <span class=\"price\">Rs 10</span></li>\n <li><a>Book</a> <span class=\"price\">Rs 90</span></li>\n <li>Contact</li>\n</ul>"}),kitTable([L("matched text","mila text")],R.map(x=>[x]))],`${R.length} element(s) matched.`,`${R.length} element mile.`]});
