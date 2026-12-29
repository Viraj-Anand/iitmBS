tracer('d-trace',[
 ['Skip',['R[0] = M[0]      // M[0] is 4','R[1] = M[1]      // M[1] is 9','R[2] = R[1] - R[0]','if R[2] < R[0], skip the next line','R[2] = R[2] - R[0]','M[2] = R[2]'],
  [[0,{'R[0]':4,'R[1]':'?','R[2]':'?','M[2]':'?'},'Load the first number into a register.','Pehla number register mein laao.'],
   [1,{'R[0]':4,'R[1]':9,'R[2]':'?','M[2]':'?'},'Load the second number.','Doosra number laao.'],
   [2,{'R[0]':4,'R[1]':9,'R[2]':5,'M[2]':'?'},'9 - 4 = 5.','9 - 4 = 5.'],
   [3,{'R[0]':4,'R[1]':9,'R[2]':5,'M[2]':'?'},'Is 5 < 4? No, so nothing is skipped.','Kya 5 < 4? Nahi, to kuch skip nahi.'],
   [4,{'R[0]':4,'R[1]':9,'R[2]':1,'M[2]':'?'},'The new R[2] uses the old R[2]: 5 - 4 = 1.','Naya R[2] purane R[2] se banta hai: 5 - 4 = 1.'],
   [5,{'R[0]':4,'R[1]':9,'R[2]':1,'M[2]':1},'Store the result back into memory.','Result wapas memory mein rakho.']]],
 ['Loop',['MOV R1, 0','MOV R2, 3','loop: ADD R1, R2    // R1 = R1 + R2','      DEC R2','      JNZ loop'],
  [[0,{R1:0,R2:'?'},'Start the sum at 0.','Sum 0 se shuru.'],[1,{R1:0,R2:3},'R2 counts down.','R2 ulti ginti karega.'],
   [2,{R1:3,R2:3},'Add 3.','3 jodo.'],[3,{R1:3,R2:2},'Count down.','Ek ghatao.'],[4,{R1:3,R2:2},'R2 is not 0: jump back.','R2 zero nahi: wapas jump.'],
   [2,{R1:5,R2:2},'Add 2.','2 jodo.'],[3,{R1:5,R2:1},'Count down.','Ek ghatao.'],[4,{R1:5,R2:1},'Not 0: jump back.','Zero nahi: wapas.'],
   [2,{R1:6,R2:1},'Add 1.','1 jodo.'],[3,{R1:6,R2:0},'R2 reaches 0.','R2 zero ho gaya.'],[4,{R1:6,R2:0},'The jump is not taken. The loop ends with R1 = 6.','Jump nahi hota. R1 = 6 ke saath loop khatam.']]]]);
sorter('d-parts',['ALU','Control unit','Program counter','Cache','ROM'],[
 ['Comparing whether two registers are equal','Do registers barabar hain ya nahi',0,'Comparison is logic work.','Tulna logic ka kaam hai.'],
 ['Holding the address of the next instruction','Agle instruction ka address rakhna',2,'That is exactly the PC.'],
 ['Keeping the start-up firmware when power is off','Bijli band hone par bhi start-up firmware bachana',4,'ROM or flash keeps data without power.'],
 ['Keeping a recently used value close to the CPU','Haal mein use hui value CPU ke paas rakhna',3,'Cache is for often used data.'],
 ['Decoding an instruction and sending signals','Instruction decode karke signal bhejna',1,'The control unit directs the other parts.'],
 ['Adding two register values','Do registers jodna',0,'Arithmetic happens in the ALU.']]);
