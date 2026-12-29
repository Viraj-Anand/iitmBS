module.exports=({group,num,mcq,multiq,mc})=>{
mc('axis','[[x and y are 1D arrays of the same length. What is x @ y? ~~ x aur y barabar lambai ke 1D arrays hain. x @ y kya hai?]]',[
 ['[[their dot product, one number ~~ unka dot product, ek number]]',1,'Right. It multiplies matching entries and adds them.'],
 ['[[the entry by entry product, an array ~~ entry-by-entry product, ek array]]',0,'That is x * y.'],
 ['[[the outer product, a matrix ~~ outer product, ek matrix]]',0,'That needs np.outer(x, y).'],
 ['[[a syntax error ~~ syntax error]]',0,'@ is the matrix multiplication operator in Python.']],
 '[[@ is matrix multiplication. ~~ @ matrix multiplication hai.]]','[[For 1D arrays matrix multiplication is the dot product. ~~ 1D arrays ke liye matrix multiplication hi dot product hai.]]');
mc('merge','[[You want only those employees whose department id exists in the departments table. Which how do you pass? ~~ Sirf wahi employees chahiye jinka department id departments table mein hai. how kya doge?]]',[
 ['inner',1,'Right. Only keys present on both sides stay.'],['left',0,'Left keeps employees with unknown departments too, with NaN.'],['outer',0,'Outer keeps everything from both sides.'],['cross',0,'Cross pairs every row with every row.']],
 '[[Which one drops unmatched rows? ~~ Kaunsa bina match wali rows hatata hai?]]','[[Inner keeps matching keys only. ~~ Inner sirf match hone wali keys rakhta hai.]]');
mc('pivot','[[A long table has the columns Date, City, Temp. Which call makes one column per city with Date as the index? ~~ Long table mein Date, City, Temp columns hain. Har city ka ek column aur Date index, kaunsa call?]]',[
 ['df.pivot(index="Date", columns="City", values="Temp")',1,'Right.'],['df.transpose()',0,'Transpose flips rows and columns as they are. It does not group by city.'],['df.groupby(["Date","City"]).sum()',0,'That stays long, with a two level index.'],['df.melt(id_vars="Date")',0,'melt goes the other way, wide to long.']],
 '[[Long to wide. ~~ Long se wide.]]','[[pivot names the index, the new columns and the values. ~~ pivot mein index, naye columns aur values batate hain.]]');
mc('apply','[[marks holds 35, 40 and NaN. A map returns "P" if m >= 40 else "F". What do the three rows get? ~~ marks mein 35, 40 aur NaN hain. map "P" deta hai agar m >= 40, warna "F". Teeno rows ko kya milega?]]',[
 ['F, P, F',1,'Right. NaN >= 40 is False, so it goes to else.'],['F, P, NaN',0,'map calls the function on NaN too, unless you pass na_action="ignore".'],['F, F, F',0,'40 >= 40 is True.'],['[[an error ~~ error]]',0,'Comparing NaN with a number is allowed.']],
 '[[What does a comparison with NaN give? ~~ NaN se comparison kya deta hai?]]','[[35 fails, 40 passes, NaN compares as False. ~~ 35 fail, 40 pass, NaN False hota hai.]]');
group('[[NumPy ~~ NumPy]]');
num('Sum along an axis','numpy',[[3,1,4,5,9,2,1],[2,7,1,8,2,8,0],[6,6,2,1,3,4,1]],(a,b,c,d,e,f,ax)=>{const col=[a+d,b+e,c+f],row=[a+b+c,d+e+f],v=ax?row[1]:col[1];return{
 q:`<p>[[A = np.array([[${a}, ${b}, ${c}], [${d}, ${e}, ${f}]]). What is A.sum(axis=${ax})[1]? ~~ A = np.array([[${a}, ${b}, ${c}], [${d}, ${e}, ${f}]]). A.sum(axis=${ax})[1] kya hai?]]</p>`,a:v,
 w:[[ax?col[1]:row[1],'[[You summed along the other axis. ~~ Tumne doosre axis ke saath joda.]]']],
 h:'[[axis=0 adds down columns, axis=1 adds along rows. Index 1 is the second. ~~ axis=0 column ke neeche, axis=1 row ke saath. Index 1 matlab doosra.]]',s:`<p>axis=0: ${col.join(', ')}. axis=1: ${row.join(', ')}.</p>`}});
num('Dot product','dot',[[1,2,3,4,0,2],[2,1,5,3,3,1],[4,4,1,0,2,6]],(a,b,c,d,e,f)=>({q:`<p>[[x = [${a}, ${b}, ${c}] and y = [${d}, ${e}, ${f}]. What is x @ y? ~~ x = [${a}, ${b}, ${c}], y = [${d}, ${e}, ${f}]. x @ y kitna hai?]]</p>`,a:a*d+b*e+c*f,
 w:[[a+b+c+d+e+f,'[[Multiply matching entries first, then add. ~~ Pehle matching entries guna karo, phir jodo.]]']],h:'[[Multiply in pairs, then add. ~~ Jodiyon mein guna, phir jod.]]',s:`<p>${a*d} + ${b*e} + ${c*f} = ${a*d+b*e+c*f}.</p>`}));
group('[[Pandas ~~ Pandas]]');
num('Row count of a merge','merge',[[5,4,3],[8,6,4],[10,7,7]],(l,r,m)=>({q:`<p>[[The left table has ${l} rows and the right has ${r} rows, with unique keys on both sides. ${m} keys are common. How many rows does an outer merge give? ~~ Left table mein ${l} rows, right mein ${r}, dono mein keys unique. ${m} keys common hain. Outer merge mein kitni rows?]]</p>`,a:l+r-m,
 w:[[m,'[[That is the inner merge. ~~ Ye inner merge hai.]]'],[l+r,'[[Common keys must be counted once. ~~ Common keys ek hi baar ginni hain.]]']],h:'[[Union of the keys. ~~ Keys ka union.]]',s:`<p>${l} + ${r} - ${m} = ${l+r-m}.</p>`}));
num('Distinct values','apply',[[12,45,67,45,90],[10,11,55,80,81],[41,39,40,100,5]],(...v)=>{const f=x=>x>=60?'A':x>=40?'B':'C',n=new Set(v.map(f)).size;return{
 q:`<p>[[marks = [${v.join(', ')}]. A new column is "A" if marks are at least 60, "B" if at least 40, else "C". How many distinct values does the new column have? ~~ marks = [${v.join(', ')}]. Naya column "A" agar marks kam se kam 60, "B" agar kam se kam 40, warna "C". Naye column mein kitni alag values?]]</p>`,a:n,
 w:[[v.length,'[[Count distinct values, not rows. ~~ Rows nahi, alag values gino.]]']],h:'[[Label each row, then count the different labels. ~~ Har row ko label do, phir alag labels gino.]]',s:`<p>${v.map(f).join(', ')}.</p>`}});
multiq('Missing values','merge','[[After a left merge some right columns are NaN. Which are true? ~~ Left merge ke baad kuch right columns NaN hain. Kya sahi hai?]]',[
 ['[[Those left rows had no matching key ~~ Un left rows ki key match nahi hui]]',1],['[[An integer column with NaN becomes float ~~ NaN wala integer column float ban jaata hai]]',1],['[[The number of rows can be smaller than the left table ~~ Rows left table se kam ho sakti hain]]',0],['[[NaN == NaN is True ~~ NaN == NaN True hota hai]]',0]],
 '[[Left merge never drops a left row. ~~ Left merge koi left row nahi hatata.]]','[[Unmatched rows stay with NaN, and NaN is not equal to anything. ~~ Bina match wali rows NaN ke saath rehti hain, aur NaN kisi ke barabar nahi.]]');
mcq('Git','git','[[Which command records the staged changes as a snapshot? ~~ Staged changes ko snapshot ki tarah kaunsa command save karta hai?]]',[
 ['git commit',1,'Right.'],['git add',0,'add only stages.'],['git push',0,'push sends commits to the server.'],['git switch',0,'switch changes branches.']],
 '[[Stage, then save. ~~ Pehle stage, phir save.]]','[[add stages, commit records, push uploads. ~~ add stage karta hai, commit record, push upload.]]');
};
