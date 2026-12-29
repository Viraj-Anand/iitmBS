(()=>{
  const on=new Set(),out=el('div');
  function draw(){const m=on.has('main.c'),u=on.has('util.c'),cmds=[...(m?['gcc -c main.c']:[]),...(u?['gcc -c util.c']:[]),...(m||u?['gcc -o app main.o util.o']:[])];
    out.replaceChildren(pre('app: main.o util.o\nmain.o: main.c\nutil.o: util.c'),pre('$ make\n'+(cmds.join('\n')||"make: 'app' is up to date.")),line(L('Press the files you have edited since the last build.','Pichhle build ke baad jo files badli, unhe dabao.')))}
  body('d-make').append(chips('edited files',['main.c','util.c'],on,draw),out);onLang(draw);
})();
sorter('d-net',[['ping'],['dig'],['ss'],['df'],['du']],[
 ['Is the server reachable?','Server tak pahunch sakte hain?',0,'ping sends echo requests.','ping echo request bhejta hai.'],
 ['What address does this name have?','Is naam ka address kya hai?',1,'dig asks DNS.','dig DNS se poochta hai.'],
 ['Which program listens on port 80?','Port 80 par kaun sun raha hai?',2,'ss -tulpn lists listening sockets.','ss -tulpn sunne wale sockets dikhata hai.'],
 ['Is a disk partition full?','Disk partition bhar gayi?',3,'df shows free space per file system.','df har file system ki khaali jagah dikhata hai.'],
 ['How big is this folder?','Ye folder kitna bada hai?',4,'du adds up what a folder uses.','du folder ka size jodta hai.']]);
