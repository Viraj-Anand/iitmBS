sorter('d-why',[['Redundancy','Redundancy'],['Atomicity','Atomicity'],['Concurrency','Concurrency'],['Security','Security']],[
 ['A student changes address, but only one of two files is updated.','Student ne address badla, par do mein se sirf ek file update hui.',0,'Two copies of one fact disagree.','Ek baat ki do copy alag ho gayi.'],
 ['Power fails after money left one account and before it reached the other.','Ek account se paisa kata aur doosre mein pahunchne se pehle bijli gayi.',1,'Either both steps must happen or neither.','Ya dono step hon ya ek bhi nahi.'],
 ['Two clerks sell the last seat at the same moment.','Do clerk ek hi pal mein aakhri seat bech dete hain.',2,'Simultaneous updates need control.','Ek saath update par control chahiye.'],
 ['An intern can open the salary file and read everything.','Intern salary file khol kar sab padh sakta hai.',3,'A DBMS can grant access to parts only.','DBMS sirf hisson ka access de sakta hai.']]);
sorter('d-indep',[['Physical'],['Logical'],['View']],[
 ['An index is added so that searches get faster.','Search tez karne ke liye index joda.',0,'Only storage changed. Programs stay as they are.','Sirf storage badla. Programs waise hi.'],
 ['A new column phone is added to the student table.','student table mein naya column phone joda.',1,'The design of the data changed.','Data ka design badla.'],
 ['One screen is changed to hide marks from the librarian.','Librarian ki screen se marks chhupa diye.',2,'Only what one user sees changed.','Sirf ek user ko dikhne wali cheez badli.'],
 ['The files are moved from a hard disk to an SSD.','Files hard disk se SSD par le gaye.',0,'Where bytes live is a physical matter.','Bytes kahan hain, ye physical baat hai.'],
 ['One table is split into two related tables.','Ek table ko do judi tables mein toda.',1,'The logical schema changed.','Logical schema badla.']]);
