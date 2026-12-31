const A=require('./eras.js');
module.exports=({group,num,mcq,multiq,mc,multi,nm,r})=>{
group('Compute');
num('Faster by a factor','timeline',[[12.5,93],[10,75],[6,40]],(h,m)=>({
 q:`<p>A product needed ${h} hours of work. With a line it needs ${m} minutes. How many times as many can be made with the same work?</p>`,a:h*60/m,tol:.02,
 w:[[h/m,'Hours and minutes are mixed.'],[m/(h*60),'The other way round.'],[h*60/m-1,'That is how much more. Asked is how many times as many.']],h:'Bring both to minutes.',s:`<p>$${h}\\cdot60/${m}=${r(h*60/m)}$.</p>`}));
num('Doublings','moore',[[2,20],[2,12],[3,18]],(d,t)=>({
 q:`<p>Something doubles every ${d} years. By which factor has it grown after ${t} years?</p>`,a:2**(t/d),tol:.5,
 w:[[2*t/d,'Doubling multiplies each time, it does not add.'],[2**t,'It doubles only every '+d+' years.'],[t/d,'That is the number of doublings.']],h:'How many doublings are there?',s:`<p>${t/d} doublings: $2^{${t/d}}=${2**(t/d)}$.</p>`}));
num('Better steam engine','timeline',[[.5,2,1000],[.5,3,600],[1,4,800]],(a,b,c)=>({
 q:`<p>A pump burns ${c} kg of coal a day with an engine that turns ${a} % of the heat into work. A better one turns ${b} % into work. How many kg does it need for the same work?</p>`,a:c*a/b,tol:.6,
 w:[[c*b/a,'A better engine needs less.'],[c*(1-(b-a)/100),'The ratio of the two efficiencies counts.']],h:'Same work: coal times efficiency stays the same.',s:`<p>$${c}\\cdot${a}/${b}=${r(c*a/b,1)}$ kg.</p>`}));
group('Understand');
mcq('What brought the second era?','timeline','What was the driving force of the second industrial revolution?',[
 ['Electric power',1,'Right. It made mass production possible, and the assembly line is its best-known result.'],['Mechanisation by steam',0,'That was the first.'],['Computers',0,'They came in the third.'],['Sensors',0,'They belong to the fourth.']],'Think of what drives the motors of a line.','Steam drove one long shaft for the whole hall. Electric motors stand wherever they are needed.');
mcq('Electric car','cte','Why does an electric car belong to the third era, and a driverless truck to the fourth?',[
 ['The driverless truck decides for itself from data',1,'Right. The motor is not the point.'],['The truck is larger',0,'Size does not matter.'],['Electric cars came later than all the others',0,'The first designs are old.'],['The truck uses hydrogen',0,'It may use anything.']],'What is new about each of them?','Ask what has become cheap. Here it is the decision.');
multiq('Revolution','criteria','Which two conditions make a change a revolution?',[['Nobody had asked for it',1],['It happens quickly',1],['It makes everything cheaper',0],['It comes from a government',0],['It replaces all workers',0]],'Think of horses and cars.','Something can be useful and cheap without being a revolution.');
mcq('Sensors without decisions','subset','A plant has fitted all machines with sensors. The numbers appear on a screen, and nobody uses them. What is it?',[
 ['IIoT, but not yet Industry 4.0',1,'Right. The decision is missing.'],['Industry 4.0, since there are sensors',0,'What has changed in the way of working?'],['Neither of them',0,'The machines are connected, so IIoT it is.'],['The third era',0,'Connected machines go beyond that.']],'What does Industry 4.0 add?','This is the most frequent state of all.');
mcq('Role of digital technology','mixed','What changed between the third and the fourth era in the role of digital technology?',[
 ['From one department to the way the whole company works',1,'Right.'],['From software to hardware',0,'It was rather the other way round.'],['From the factory to the office and back',0,'It was in both before.'],['From expensive to free',0,'It is cheaper, but not free.']],'Who was responsible for it before?','Before, one called the IT department. Now every department depends on it.');
group('Real situations');
mcq('A vendor calls','promise','A vendor offers "a complete Industry 4.0 package". What do you ask first?',[
 ['Which decision will be better, and how do we measure it?',1,'Right. Everything else follows.'],['How many sensors are included?',0,'More sensors are not a goal.'],['Is it certified as 4.0?',0,'There is no such general certificate.'],['Can we have it by Friday? The board meets on Monday.',0,'First you should know what for.']],'What did the study say about the term?','If there is no answer, it is a slogan.');
mcq('Connected press','hydro','You connect a 30-year-old press to the network. What must be settled before that?',[
 ['How it runs when the network is down, and who knows how',1,'Right. And separate its network from the office.'],['Its colour in the dashboard',0,'That can wait.'],['Nothing, it is only reading data and changes no machine',0,'A connection works in both directions unless you prevent it.'],['Whether it is still insured',0,'Useful, but it does not keep it running.']],'What helped Norsk Hydro?','Practise the manual mode once a year.');
mcq('First project','needs','Your boss wants to begin with an autonomous factory. The plant writes its stops on paper. What do you suggest?',[
 ['Record the stops automatically at one machine and see what they cost',1,'Right. First see, then predict, then decide.'],['Buy the autonomous system at once, before the competitors have it',0,'It would have nothing to learn from.'],['Wait until all machines are new',0,'Old machines can be fitted with sensors.'],['Hire twenty data scientists',0,'There are no data yet.']],'What does a decision need?','A small success also convinces the people in the hall.');
mc('order','Put the triggers in order.',[
 ['Steam engine, assembly line, IT, IoT',1,'Right.'],['Assembly line, steam engine, IT, IoT',0,'A line needs power first.'],['Steam engine, IT, assembly line, IoT',0,'The line is from 1913, the computer came later.']],'Power, division of work, computers, network.','About 1780, 1870 to 1913, 1960 and 2010.');
nm('speed',[[8,48],[5,60],[9,120]],(h,m)=>({
 q:`<p>The work for one unit falls from ${h} hours to ${m} minutes. How many times as many units are made in the same time?</p>`,a:h*60/m,tol:.02,w:[[h/m,'Bring both to minutes first.'],[m/(h*60),'The other way round.']],h:'Hours times 60, divided by minutes.',s:`<p>$${h}\\cdot60/${m}=${r(h*60/m)}$.</p>`}));
mc('both','Which part of Industry 4.0 is evolution rather than revolution?',[
 ['Turning paper into files',1,'Right. It has been going on since the third era.'],['Printing parts where they are needed',0,'Nobody expected that.'],['Customers who take part in every step',0,'This breaks with the old chain.']],'What was already going on in 1980?','Both kinds together make up the fourth era.');
mc('who','Who made the term Industrie 4.0 known?',[
 ['Kagermann, Wahlster and Lukas, at the Hanover fair of 2011',1,'Right.'],['Klaus Schwab, in 2016, in a book on the fourth revolution',0,'He spread the wider term "Fourth Industrial Revolution".'],['Henry Ford, in 1913',0,'He stands for the second era.']],'Which country, which fair?','Schwab came a few years later.');
mc('subsetq','Which statement is right?',[
 ['IIoT is a part of Industry 4.0',1,'Right.'],['Both words mean the same',0,'One is equipment, the other a way of working.'],['Industry 4.0 is a part of IIoT',0,'The other way round.']],'Which one also contains decisions?','Without connected machines there are no data, and without data no decision.');
nm('moore',[[10],[16],[8]],t=>({
 q:`<p>Transistors double every two years. By which factor do they grow in ${t} years?</p>`,a:2**(t/2),tol:.4,w:[[t,'That is adding, not doubling.'],[2**t,'Every two years, not every year.']],h:'Number of doublings: half of the years.',s:`<p>$2^{${t/2}}=${2**(t/2)}$.</p>`}));
mc('door','Why did an attack on office computers hit the plants of Norsk Hydro?',[
 ['Orders, plans and machines depended on the same network',1,'Right.'],['The attackers broke into the halls and switched off the power',0,'Nobody was there in person.'],['The machines were too old',0,'The old way of running them even helped.']],'What did the machines need from the computers?','Separate networks limit the damage.');
mc('first','"What is Industry 4.0?" Which beginning is strongest?',[
 ['"Machines and supply chains that decide with data. For example, a pump reports wear and the repair is planned before it fails."',1,'Right. One sentence and one picture.'],['"The fourth industrial revolution."',0,'That is only the name.'],['"IoT, AI, cloud, robots and big data."',0,'A list of tools without a purpose.'],['"A German research programme of 2011."',0,'True, but it answers another question.']],'What would a plant manager remember?','Then add how it differs from IIoT.');
// worked problems: the same kind with a twist
const pz=(q,a,w,h,s,tol)=>({q:`<p>${q}</p>`,a,w,h,s:`<p>${s}</p>`,...(tol?{tol}:{})});
const par=x=>x<0?`(${r(x)})`:r(x);
const f3=x=>(+x).toFixed(3);
mc('p_order','A filling machine stops by itself when a bottle is missing. It is controlled by a fixed program and has no network. Which era?',[['The second, because it works on a belt',0,'The belt is older, but the program is what matters.'],['The third: automation with a computer',1,'It follows a fixed rule and is not connected.'],['The fourth, because it decides by itself',0,'It decides nothing with data, it follows a rule.'],['None of them, because it has a sensor',0,'Sensors belong to the third era as well.']],'Is it connected? Does it learn from data?','A stored program is the mark of the third era. Networked machines that use data belong to the fourth.');
multi('p_criteria2','What belongs to the first industrial revolution?',[['Steam engine',1,''],['Mechanical loom',1,''],['Assembly line',0,'That is the second.'],['Railway',1,'Steam in transport.'],['Programmable controller',0,'That is the third.']],'Coal, steam and iron.','Steam drives machines and trains. Assembly line and electricity came in the second, computers in the third.');
nm('p_kinds2',[[4,6],[8,10],[2,3]],(a,n)=>pz(`The number of connected sensors in a plant doubles every $${a}$ years. By which factor does it grow in $${a*n/2}$ years?`,2**(n/2),[[n/2,'That is the number of doublings.'],[n,'It doubles, it does not add up.']].filter(q=>Math.abs(q[0]-2**(n/2))>.01),'Number of doublings as a power of 2.',`$${a*n/2}/${a}=${n/2}$ doublings: $2^{${n/2}}=${r(2**(n/2))}$.`));
};
