/* situations with status codes */
(()=>{const C=[['The note was saved and got the number 12.','201','Created: something new exists now.'],['The page does not exist.','404','Not found.'],['The code divides by zero.','500','The program crashed: the fault of the server.'],['You are not logged in.','401','Unauthorized: the server does not know who you are.'],['You are logged in, but the page is for admins.','403','Forbidden: known, but not allowed.'],['The route only takes POST, and you sent GET.','405','Method not allowed.'],['The note was deleted, there is nothing to show.','204','No content: it worked, the body is empty.'],['After the login you are sent to the start page.','302','Found: look there for now.'],['The JSON in the request is broken.','400','Bad request.'],['Your saved copy of the picture is still up to date.','304','Not modified: use your copy.']],A=['201','204','302','304','400','401','403','404','405','500'];let i=0;const q=el('p',{class:'say'}),o=el('div',{class:'ctl'}),m=say();
  function draw(){q.textContent=C[i][0];m.textContent='';o.replaceChildren(...A.map(a=>btn(a,()=>{m.textContent=a===C[i][1]?`Right. ${C[i][2]}`:`Not ${a}. ${a[0]===C[i][1][0]?'The class is right, the number is not.':'Look at the first digit: who is to blame, or did it work?'}`},'btn quiet')))}
  body('d-code').append(q,o,m,row(btn('Next',()=>{i=(i+1)%C.length;draw()})));draw()})();
trace('d-t1',[
{n:'Parse a line',c:`line = "GET /tea?size=2&milk=yes HTTP/1.1"
method, target, version = line.split()
path, query = target.split("?")
args = dict(p.split("=") for p in query.split("&"))
print(method, path, args["milk"], len(args))`,o:[['GET /tea yes 2',1,'Method, path, one value, and two parameters.'],['GET /tea?size=2 yes 2',0,'The path ends at the question mark.'],['GET /tea yes 1',0,'size and milk are two.'],['GET tea yes 2',0,'The slash belongs to the path.']],s:['split() cuts at the spaces: method, target, version.','The target is cut at the question mark.','Then the query at each & sign, and each pair at =.']},
{n:'Which class?',c:`codes = [200, 204, 301, 404, 503]
print([c // 100 for c in codes].count(2), [c for c in codes if c >= 400])`,o:[['2 [404, 503]',1,'200 and 204 are successes, two are errors.'],['1 [404, 503]',0,'204 is a success too.'],['2 [301, 404, 503]',0,'301 is a redirect, no error.'],['2 2',0,'The second part prints the list.']],s:['Whole-number division by 100 gives the class.','Two codes are in class 2.','From 400 on: 404 and 503.']},
]);
