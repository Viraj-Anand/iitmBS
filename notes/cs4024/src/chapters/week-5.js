sorter('d-debug',['Server not listening yet, or wrong port','Server never reads the request','Server reads but never writes a reply','Reply sent but in a format the client cannot parse'],[
 ['The client\u2019s connect() call itself fails or times out, before anything else happens.','',0,'If the connection cannot even be made, the server is not accepting on that address and port yet.'],
 ['The browser shows a TCP handshake succeeded, but the page never loads and the server logs show no request was ever printed.','',1,'The connection is fine, but the server is stuck before it even reads the incoming bytes.'],
 ['The server prints the request it received, but the browser keeps "waiting for" the server forever.','',2,'The server saw the request but never sent anything back.'],
 ['The server sends a response, but the client was expecting a specific header or terminator that never arrives, so it keeps reading.','',3,'The bytes went out, but not in the shape the client\u2019s parser is waiting for.']
]);
