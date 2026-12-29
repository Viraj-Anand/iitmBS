panel("d-abc",[["s","units in stock",100,1200,50,600],["d","units sold per day",5,60,5,20]],({s,d})=>{const days=s/d;
 return[[kitTable([L("measure","maap"),L("value","value")],[[L("days of inventory","days of inventory"),fx(days,1)],[L("turns per year","saal mein turn"),fx(365/days,1)]])],days>45?"Slow: money is stuck on the shelf.":days<10?"Very lean: a late delivery means an empty shelf.":"A middle level.",days>45?"Dheema: paisa shelf par phansa hai.":days<10?"Bahut kam: delivery late hui to shelf khaali.":"Beech ka level."]});
sorter("d-entry",[["Asset up, liability up","Asset aur liability badhe"],["Asset up, equity up","Asset aur equity badhe"],["One asset up, another down","Ek asset badhe, doosra ghate"]],[
 ["The firm takes a bank loan","Company bank se loan leti hai",0,"cash comes in and a debt appears.","cash aaya aur karz bana."],
 ["Owners put in more money","Maalik aur paisa lagate hain",1,"cash and owners’ claim both rise.","cash aur maalik ka hissa dono badhe."],
 ["A machine is bought for cash","Machine cash mein kharidi",2,"cash falls, equipment rises.","cash ghata, equipment badha."],
 ["Goods bought on credit","Udhaar par maal kharida",0,"stock rises and so does payable.","stock badha aur payable bhi."],
 ["A customer pays an old bill","Customer purana bill chukata hai",2,"receivable becomes cash.","receivable cash ban gaya."]]);
