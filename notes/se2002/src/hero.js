/* top of the page: push a few messy rows through the data pipeline */
(()=>{const box=$("#net2");if(!box)return;let k=0;const pic=el("div"),m=say();
  const raw=[["Pune ","1200"],["pune","1200"],["Delhi","n/a"],["delhi","900"],["Goa","700"]];
  const steps=[["Source","Source: raw rows as collected.","Source: jaise mile waise raw rows.",r=>r],
    ["Trim","Trim spaces and fix capitals.","Space hatao aur capital theek karo.",r=>r.map(x=>[x[0].trim().toLowerCase(),x[1]])],
    ["Drop bad","Drop rows without a number.","Bina number wali rows hatao.",r=>r.filter(x=>Number.isFinite(+x[1]))],
    ["Dedupe","Remove repeated rows.","Dohraayi rows hatao.",r=>r.filter((x,i)=>r.findIndex(y=>y[0]===x[0]&&y[1]===x[1])===i)]];
  function draw(){let r=raw;for(let i=1;i<=k;i++)r=steps[i][3](r);
    pic.replaceChildren(el("div",{class:"scroll"},el("table",{style:"min-width:0"},el("tbody",{},...r.map(x=>el("tr",{},el("td",{text:JSON.stringify(x[0])}),el("td",{text:x[1]})))))));
    m.textContent=L(`${steps[k][0]}: ${steps[k][1]} ${r.length} rows.`,`${steps[k][0]}: ${steps[k][2]} ${r.length} rows.`)}
  box.append(pic,el("div",{class:"dctl"},btn("Next step",()=>{k=Math.min(3,k+1);draw()}),btn("Start over",()=>{k=0;draw()},"btn quiet")),m);draw();onLang(draw)})();
