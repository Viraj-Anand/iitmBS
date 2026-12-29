tracer('d-run',[
['LDI A, 7',['T1: MAR ← PC','T2: IR ← M[MAR], PC ← PC + 1','T3: A ← constant in IR'],[
 [0,{PC:4,MAR:4,IR:'?',A:0},'The address of the instruction goes to the memory address register.','Instruction ka address memory address register mein jaata hai.'],
 [1,{PC:5,MAR:4,IR:'LDI 7',A:0},'The instruction arrives. The counter already points to the next one.','Instruction aa gayi. Counter agli par pahunch gaya.'],
 [2,{PC:5,MAR:4,IR:'LDI 7',A:7},'The decoder has seen LDI: the constant goes from IR to A. Done in three states.','Decoder ne LDI dekha: constant IR se A mein. Teen states mein khatam.']]],
['ADD B',['T1: MAR ← PC','T2: IR ← M[MAR], PC ← PC + 1','T3: TMP ← B','T4: A ← A + TMP, set flags'],[
 [0,{PC:5,MAR:5,IR:'LDI 7',A:7,B:9,TMP:0,Z:0},'The same start as always.','Hamesha wali shuruaat.'],
 [1,{PC:6,MAR:5,IR:'ADD B',A:7,B:9,TMP:0,Z:0},'Now the opcode is known: ADD.','Ab opcode pata hai: ADD.'],
 [2,{PC:6,MAR:5,IR:'ADD B',A:7,B:9,TMP:9,Z:0},'The bus carries only one value at a time, so B waits in a helper register.','Bus ek baar mein ek hi value le jaati hai, isliye B helper register mein rukta hai.'],
 [3,{PC:6,MAR:5,IR:'ADD B',A:16,B:9,TMP:9,Z:0},'The ALU adds, A takes the result and the flags are set.','ALU jodta hai, A result leta hai aur flags set hote hain.']]],
['JZ 2',['T1: MAR ← PC','T2: IR ← M[MAR], PC ← PC + 1','T3: if Z = 1: PC ← address in IR'],[
 [0,{PC:6,MAR:6,IR:'ADD B',Z:1},'Say the last result was zero, so Z = 1.','Maano pichla result zero tha, to Z = 1.'],
 [1,{PC:7,MAR:6,IR:'JZ 2',Z:1},'Without a jump the program would go on at 7.','Jump na ho to program 7 par jaata.'],
 [2,{PC:2,MAR:6,IR:'JZ 2',Z:1},'Z is 1, so the counter gets 2. The next fetch reads there.','Z 1 hai, to counter ko 2 milta hai. Agla fetch wahin se.']]]]);
