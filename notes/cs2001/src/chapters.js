// The weeks in reading order. The slug week-N links a chapter to the week wise past questions.
const review=['Review',['cheat','check']];
module.exports=[
{part:'Weeks 1 to 4'},
{slug:'week-1',title:'Week 1: Why a database system',line:'Problems of plain files, levels of abstraction, schema and instance.',tex:'\\text{view}\\to\\text{logical}\\to\\text{physical}',ready:{
 desc:'Database management systems week 1: why a DBMS, abstraction levels, data independence, DDL and DML. Notes in English and Hinglish.',
 intro:'[[Before SQL, a question: why not just use files? This week gives the reasons and the words used all term. ~~ SQL se pehle ek sawaal: sirf files se kaam kyun nahi chalta? Is week mein wajah aur poore term ke shabd.]]',
 groups:[['Ideas',['why', 'levels', 'languages']],review],
 demos:{'d-why':'Which problem is it?','d-indep':'Which level changed?'},lib:['kit.js', 'algo.js']}},
{slug:'week-2',title:'Week 2: Relational model and first SQL',line:'Keys, CREATE TABLE, SELECT, LIKE and NULL.',tex:'\\text{PK}\\subset\\text{CK}\\subset\\text{SK}',ready:{
 desc:'Database management week 2: relational model, keys, CREATE TABLE, SELECT, LIKE and NULL. Notes in English and Hinglish.',
 intro:'[[Tables, keys and your first queries. Most later weeks stand on these. ~~ Tables, keys aur pehli queries. Aage ke zyadatar hafte inhi par tike hain.]]',
 groups:[['Model',['relational', 'keys']],['SQL',['ddl', 'select', 'nulls']],review],
 demos:{'d-keys':'Test a set of columns','d-where':'Predict the result'},lib:['kit.js', 'algo.js']}},
{slug:'week-3',title:'Week 3: Joins, grouping and subqueries',line:'Joins, GROUP BY, HAVING, nested queries, views and triggers.',tex:'R\\bowtie S',ready:{
 desc:'Database management week 3: joins, aggregates, GROUP BY, HAVING, subqueries, set operations, views, constraints and triggers. Notes in English and Hinglish.',
 intro:'[[This is where SQL questions get long. Take them apart in the order the database works. ~~ Yahan SQL ke sawaal lambe hote hain. Unhe usi kram mein todo jisme database kaam karta hai.]]',
 groups:[['Combining',['joins', 'groups', 'nested']],['More SQL',['sets', 'rules']],review],
 demos:{'d-join':'Try each join','d-group':'Group and filter','d-sub':'SOME, ALL, EXISTS'},lib:['kit.js', 'algo.js']}},
{slug:'week-4',title:'Week 4: ER design and relational algebra',line:'ER diagrams, mapping to tables, algebra and calculus.',tex:'\\pi_{A}(\\sigma_{c}(R))',ready:{
 desc:'Database management week 4: entity relationship diagrams, mapping to tables, relational algebra and relational calculus. Notes in English and Hinglish.',
 intro:'[[Draw the world first, then turn the drawing into tables, and describe queries with a small algebra. ~~ Pehle duniya ka diagram, phir usse tables, aur queries ke liye chhota sa algebra.]]',
 groups:[['Design',['er', 'schema']],['Languages',['algebra', 'calculus']],review],
 demos:{'d-er':'Read the cardinality','d-map':'Build the tables','d-ra':'Apply operators'},lib:['kit.js', 'algo.js']}},
{part:'Weeks 5 to 8'},
{slug:'week-5',title:'Week 5: Functional dependencies and decomposition',line:'Closure, keys, canonical cover, lossless join.',tex:'X\\to Y',ready:{
 desc:'Database management week 5: functional dependencies, closure, candidate keys, canonical cover, lossless join and dependency preservation. Notes in English and Hinglish.',
 intro:'[[A little logic that decides whether a table design is sound. ~~ Thoda sa logic jo batata hai ki table design sahi hai ya nahi.]]',
 groups:[['Dependencies',['fd', 'closure', 'cover']],['Splitting',['decomp']],review],
 demos:{'d-closure':'Walk a closure','d-split':'Split and test'},lib:['kit.js', 'algo.js']}},
{slug:'week-6',title:'Week 6: Normal forms',line:'1NF to BCNF and 4NF, anomalies and temporal data.',tex:'\\text{BCNF}\\subset\\text{3NF}',ready:{
 desc:'Database management week 6: normal forms, BCNF and 3NF decomposition, multivalued dependencies, 4NF, anomalies and temporal data. Notes in English and Hinglish.',
 intro:'[[One fact in one place. This week tells you when a table stores too much. ~~ Ek baat ek jagah. Ye week batata hai ki table kab zyada bojh utha rahi hai.]]',
 groups:[['Forms',['nf', 'decompose']],['Beyond',['mvd', 'design']],review],
 demos:{'d-nf':'Which normal form?','d-mvd':'Which rows are forced?'},lib:['kit.js', 'algo.js']}},
{slug:'week-7',title:'Week 7: Applications and Python',line:'Tiers, psycopg2 and SQL injection.',tex:'\\text{app}\\to\\text{DB}',ready:{
 desc:'Database management week 7: application architecture, Python with PostgreSQL using psycopg2, and SQL injection. Notes in English and Hinglish.',
 intro:'[[Real users meet the database through a program. Here is that program, and how to attack it and defend it. ~~ Asli user database se program ke zariye milta hai. Yahan wo program hai, uspar hamla aur bachav.]]',
 groups:[['Apps',['arch', 'python', 'inject']],review],
 demos:{'d-cursor':'Step through a cursor','d-inject':'See what the database receives'},lib:['kit.js', 'algo.js']}},
{slug:'week-8',title:'Week 8: Storage, disks and buffers',line:'Disk timing, replacement policies and search trees.',tex:'t=t_s+t_r+t_x',ready:{
 desc:'Database management week 8: storage hierarchy, file organisation, disk access time, buffer replacement and binary search trees. Notes in English and Hinglish.',
 intro:'[[Data lives on slow devices. These numbers explain why databases are built the way they are. ~~ Data dheeme device par rehta hai. Ye numbers batate hain database aise kyun bane hain.]]',
 groups:[['Storage',['storage', 'disk', 'buffer']],['Structures',['trees']],review],
 demos:{'d-disk':'Time one read','d-lru':'Run the buffer','d-bst':'Insert and measure'},lib:['kit.js', 'algo.js']}},
{part:'Weeks 9 to 12'},
{slug:'week-9',title:'Week 9: Indexing and hashing',line:'Dense and sparse indexes, B+ trees, hashing, bitmaps.',tex:'\\lceil n/2\\rceil',ready:{
 desc:'Database management week 9: dense, sparse and multilevel indexes, B+ trees, hashing and bitmap indexes. Notes in English and Hinglish.',
 intro:'[[How to find one row among millions in a few reads. ~~ Karodon rows mein ek row kuch hi reads mein kaise milti hai.]]',
 groups:[['Indexes',['index', 'blocks', 'bptree']],['More',['hash', 'bitmap']],review],
 demos:{'d-bpt':'Grow a B+ tree','d-hash':'Fill the buckets','d-bitmap':'AND two bitmaps'},lib:['kit.js', 'algo.js']}},
{slug:'week-10',title:'Week 10: Transactions and concurrency',line:'ACID, serializability, recoverability and locking.',tex:'T_i\\to T_j',ready:{
 desc:'Database management week 10: transactions, ACID, conflict serializability, recoverable schedules, two phase locking and deadlock. Notes in English and Hinglish.',
 intro:'[[Many users at once, and the database must still behave as if they took turns. ~~ Kai user ek saath, phir bhi database aisa lage jaise baari-baari aaye.]]',
 groups:[['Transactions',['acid', 'serial', 'recover']],['Control',['lock']],review],
 demos:{'d-prec':'Precedence graph','d-wait':'Wait-die or wound-wait'},lib:['kit.js', 'algo.js']}},
{slug:'week-11',title:'Week 11: Backup, recovery and RAID',line:'Backups, log based recovery and disk arrays.',tex:'\\text{undo},\\ \\text{redo}',ready:{
 desc:'Database management week 11: backup strategies, log based recovery with undo and redo, checkpoints and RAID. Notes in English and Hinglish.',
 intro:'[[Things fail. This week is about losing nothing that was promised. ~~ Cheezein kharab hoti hain. Ye week batata hai ki waada kiya hua kuch na khoye.]]',
 groups:[['Safety',['backup', 'log', 'raid']],review],
 demos:{'d-backup':'What to restore','d-log':'Crash and recover','d-raid':'Rebuild with XOR'},lib:['kit.js', 'algo.js']}},
{slug:'week-12',title:'Week 12: Query processing and NoSQL',line:'Plans, join costs, optimisation and NoSQL.',tex:'b_r b_s+b_r',ready:{
 desc:'Database management week 12: query processing, selection and join cost, optimisation and NoSQL. Notes in English and Hinglish.',
 intro:'[[The same query can be cheap or ruinous. Here is how the database decides. ~~ Wahi query sasti bhi ho sakti hai aur bahut mehngi bhi. Database kaise tay karta hai.]]',
 groups:[['Queries',['steps', 'cost', 'optimize']],['Wider view',['nosql']],review],
 demos:{'d-join':'Which side goes outside?','d-push':'Push the selection down'},lib:['kit.js', 'algo.js']}},
];
