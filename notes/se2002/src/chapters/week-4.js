panel("d-wrangle",[["t","trim spaces",[["off",0],["on",1]],0],["c","lower case",[["off",0],["on",1]],0]],({t,c})=>{const raw=["Pune","pune","Pune ","DELHI","Delhi","Goa"];
 const v=raw.map(x=>{let y=x;if(t)y=y.trim();if(c)y=y.toLowerCase();return y}),d=new Set(v).size;
 return[[kitTable([L("raw","raw"),L("after","baad")],raw.map((x,i)=>[JSON.stringify(x),JSON.stringify(v[i])]))],`${d} distinct cities. The truth is 3, so dedupe only after standardising.`,`${d} alag shehar. Sach 3 hai, isliye pehle ek jaisa karo phir dedupe.`]});
panel("d-regex",[["p","pattern",[["\\d+",0],["^ERR",1],["\\d{4}-\\d{2}",2],["@\\w+\\.com",3]],0]],({p})=>{const R=[/\d+/,/^ERR/,/\d{4}-\d{2}/,/@\w+\.com/][p],lines=["ERR disk full 507","2025-03 report ready","mail to ops@site.com","warning: ERR seen twice"];
 const n=lines.filter(x=>R.test(x)).length;
 return[[kitTable([L("line","line"),L("match","match")],lines.map(x=>{const m=x.match(R);return[x,m?m[0]:L("no","nahi")]}))],`${n} of 4 lines match.`,`4 mein se ${n} lines match.`]});
