module.exports=({group,mcq,mc})=>{
mc('sockets','[[Two different clients connect to the same server, on the same server port. What keeps their connections separate? ~~ Do alag clients ek hi server port se connect karte hain. Unki connections ko alag kya rakhta hai?]]',[
 ['each connection is identified by the full pair of IP address and port at both ends',1,'Right: the server port is the same, but the clients\u2019 own IP and port differ, so the full four-part identity is still unique.'],
 ['the server opens a brand new port for every client',0,'A typical server keeps listening on one well-known port; it does not need a new one per client.'],
 ['only one client can really be connected at a time',0,'A server can serve many simultaneous connections on one listening port.'],
 ['the operating system renames the server\u2019s port for each client',0,'The server\u2019s own port stays the same; it is the combination with each client\u2019s address that differs.']],
 '[[What four pieces of information does a connection really depend on? ~~ Connection asal mein kin chaar cheezon par nirbhar hai?]]','[[Source IP, source port, destination IP, destination port, all four together. ~~ Source IP, source port, destination IP, destination port, chaaron saath.]]');
};
