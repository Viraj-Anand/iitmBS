module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("status","[[A log entry has status 404. It means ~~ Log entry mein status 404. Matlab]]",[
 ["[[the resource was not found ~~ resource mila nahi]]",1,"[[Right. ~~ Sahi.]]"],["[[the request succeeded ~~ request safal]]",0,"[[Success codes begin with 2. ~~ Safal code 2 se shuru.]]"],["[[the server crashed ~~ server crash]]",0,"[[Server errors begin with 5. ~~ Server error 5 se shuru.]]"]],"[[Look at the first digit. ~~ Pehla ank dekho.]]","404 Not Found.");
mc("soup","[[Which Beautiful Soup call returns every matching tag? ~~ Beautiful Soup mein saare matching tag kaunsa call deta hai?]]",[
 ["find_all",1,"[[Right. ~~ Sahi.]]"],["find",0,"[[Only the first one. ~~ Sirf pehla.]]"],["get_text",0,"[[It returns text, not tags. ~~ Ye text deta hai, tag nahi.]]"]],"[[All, not first. ~~ Saare, sirf pehla nahi.]]","find_all.");
mc("having","[[To keep only groups with more than 10 rows, use ~~ Sirf 10 se zyada rows wale group rakhne ko]]",[
 ["HAVING",1,"[[Right, it filters groups. ~~ Sahi, group filter karta hai.]]"],["WHERE",0,"[[WHERE runs before grouping. ~~ WHERE grouping se pehle chalta hai.]]"],["ORDER BY",0,"[[That only sorts. ~~ Wo sirf sort karta hai.]]"]],"[[Filter after grouping. ~~ Group ke baad filter.]]","HAVING.");
mc("json","[[In <code>d = {\"a\": [{\"b\": 5}, {\"b\": 7}]}</code>, the value 7 is ~~ <code>d = {\"a\": [{\"b\": 5}, {\"b\": 7}]}</code> mein 7 kaise milega]]",[
 ["<code>d[\"a\"][1][\"b\"]</code>",1,"[[Right, lists start at 0. ~~ Sahi, list 0 se.]]"],["<code>d[\"a\"][2][\"b\"]</code>",0,"[[There is no third item. ~~ Teesra item nahi.]]"],["<code>d[\"b\"][1]</code>",0,"[[b is inside the list under a. ~~ b, a wali list ke andar hai.]]"]],"[[Walk in one level at a time. ~~ Ek ek level andar jao.]]","d[\"a\"][1][\"b\"].");
group("[[APIs ~~ API]]");
num("Number of pages","http",[[950,100],[1201,50],[3000,250]],(t,p)=>({q:`<p>[[An API returns ${p} records a page and there are ${t} records. How many requests to get them all? ~~ API har page ${p} record deta hai, kul ${t}. Sab lene ko kitni request?]]</p>`,a:Math.ceil(t/p),tol:.4,
 w:[[Math.floor(t/p),"[[The last partial page needs a request too. ~~ Aakhri adhoore page ko bhi request chahiye.]]"]],h:"[[Round up. ~~ Upar round.]]",s:`<p>${t}/${p} → ${Math.ceil(t/p)}.</p>`}));
mcq("Where a page gets data","scraping","[[The table is missing from the downloaded HTML but visible in the browser. Why? ~~ Download kiye HTML mein table nahi par browser mein dikhta hai. Kyun?]]",[
 ["[[JavaScript adds it after loading ~~ load ke baad JavaScript jodta hai]]",1,"[[Right. ~~ Sahi.]]"],["[[HTML cannot hold tables ~~ HTML table nahi rakh sakta]]",0,"[[It can. ~~ Rakh sakta hai.]]"],["[[the parser deletes all tables ~~ parser saare table mita deta hai]]",0,"[[Parsers keep them. ~~ Parser rakhte hain.]]"]],"[[Think of the Network panel. ~~ Network panel socho.]]","[[Call the API or use a browser tool. ~~ API call karo ya browser tool lo.]]");
};
