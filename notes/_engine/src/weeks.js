// The weeks of a course for a landing page: every week once, with its cheat sheet in the same row. src/map.js of the site calls it.
// opts.head(part,k) and opts.row(c) can change the markup of a group heading and of a week.
module.exports=(chapters,opts={})=>{
  const groups=[];chapters.forEach(c=>{if(c.part)groups.push([c.part,[]]);else groups[groups.length-1][1].push(c)});
  const bare=t=>t.replace(/Week \d+: /g,''),row=c=>`<li class="wk"><a class="wm" href="${c.slug}.html"><span class="wn">${c.n}</span><span class="wt"><b>${bare(c.title)}</b><span class="wl">${c.line}</span><span class="pg" data-slug="${c.slug}" data-n="${c.nq}" hidden></span></span></a><a class="wc" href="${c.slug}-cheat.html" aria-label="Cheat sheet, week ${c.n}">Cheat sheet</a></li>`;
  return{svg:'',rows:true,list:groups.map(([p,l],k)=>`<div class="wg"><h3>${opts.head?opts.head(p,k):p}</h3><ol>${l.map(opts.row||row).join('')}</ol></div>`).join('\n')}};
