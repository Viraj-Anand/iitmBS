module.exports={mem:{dijkstra:'[[Each step: lock in the not-yet-final node with smallest tentative distance, relax its edges. ~~ Har step: sabse chhoti tentative distance wala not-yet-final node lock karo, uski edges relax karo.]]',nat:'[[NAT keys its table by port as well as address - thats PAT. ~~ NAT apni table ko port aur address dono se key karta hai - yehi PAT hai.]]'},
sheet:[['[[Routing and NAT ~~ Routing aur NAT]]',[
['Link-state routing','[[flood link costs ~~ link costs flood karo]]','=\\text{every router runs Dijkstra from itself}','dijkstra','dijkstra'],
['Dijkstra, each step','[[pick min-distance node ~~ min-distance node chuno]]','=\\text{lock it, relax its edges}','dijkstra','dijkstra'],
['NAT table key','[[private (IP,port) ~~ private (IP,port)]]','\\to\\text{public IP, unique port}','nat','nat'],
['Private ranges','[[never public ~~ kabhi public nahi]]','=10.x.x.x,\\ 172.16\\text{-}31.x.x,\\ 192.168.x.x','nat','nat']]]],
mistakes:['[[Picking a random unvisited node in Dijkstra instead of the one with the smallest tentative distance. ~~ Dijkstra mein random unvisited node chunna, sabse chhoti tentative distance wale ki jagah.]]']};
