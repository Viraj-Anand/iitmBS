trace('d-count',['count = 0, sum = 0','while (Table 1 has more rows) {','  Read the first row X','  count = count + 1','  sum = sum + X.Total','  Move X to Table 2','}'],snap=>{
  const rows=[210,185,240];let count=0,sum=0,X='none';snap(0,{count,sum,X});
  for(const r of rows){snap(1,{count,sum,X});X=r;snap(2,{count,sum,X});count++;snap(3,{count,sum,X});sum+=r;snap(4,{count,sum,X});snap(5,{count,sum,X})}snap(6,{count,sum,X})});
sorter('d-type',[['Makes sense','Matlab banta hai'],['Does not','Nahi banta']],[
['Adding the marks of two subjects','Do subjects ke marks jodna',0,'Marks are quantities.','Marks maatra hain.'],
['Adding two roll numbers','Do roll number jodna',1,'A roll number is only a label.','Roll number sirf label hai.'],
['Comparing two dates to see which is earlier','Do dates mein pehli dhoondhna',0,'Dates have an order.','Dates ka kram hota hai.'],
['Multiplying two names','Do naam guna karna',1,'Strings cannot be multiplied.','String guna nahi hoti.'],
['Checking whether two cities are the same','Do shehar same hain ya nahi',0,'Equality works for strings.','String barabari jaanchi ja sakti hai.'],
['Averaging phone numbers','Phone numbers ka average',1,'A phone number is not a quantity.','Phone number maatra nahi.']]);
