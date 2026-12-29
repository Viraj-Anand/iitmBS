module.exports={mem:{subnet:'[[Usable hosts = 2^(host bits) - 2 (network and broadcast removed). ~~ Usable hosts = 2^(host bits) - 2 (network aur broadcast hataa kar).]]',cidr:'[[Same subnet exactly when (A AND mask) = (B AND mask). ~~ Same subnet tabhi jab (A AND mask) = (B AND mask).]]'},
sheet:[['[[Subnetting and CIDR ~~ Subnetting aur CIDR]]',[
['Total addresses','[[for /N ~~ /N ke liye]]','=2^{32-N}','subnet','subnet'],
['Usable hosts','[[minus network, broadcast ~~ network, broadcast minus]]','=2^{32-N}-2','subnet','subnet'],
['Network address','[[AND with mask ~~ mask se AND]]','=\\text{addr}\\ \\&\\ \\text{mask}','subnet','subnet'],
['Broadcast address','[[network with host bits=1 ~~ network, host bits=1]]','=\\text{network}\\ |\\ \\overline{\\text{mask}}','subnet','subnet'],
['Same subnet?','[[compare masked addresses ~~ masked addresses compare karo]]','(A\\&m)=(B\\&m)','cidr','cidr']]]],
mistakes:['[[Forgetting to subtract 2 for the network and broadcast addresses when counting usable hosts. ~~ Usable hosts ginte waqt network aur broadcast ke liye 2 minus karna bhool jaana.]]']};
