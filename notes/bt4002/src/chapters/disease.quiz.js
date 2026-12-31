module.exports=({group,num,mcq,multiq,nm,mc,multi,r,tbl})=>{

mc('projq','In the human disease network, when are two disorders joined?',
[['When at least one gene is linked to both',1,'Right. The projection onto disorders.'],
 ['When patients often have both',0,'That is comorbidity, which the network may explain but does not encode.'],
 ['When they belong to the same disorder class',0,'Classes colour the nodes; they do not make edges.'],
 ['Never: disorders are only joined to genes',0,'That is the bipartite diseasome, before it is projected.']],
'What do two disorders have in common in the bipartite graph?',
'Folding the bipartite diseasome onto disorders joins two disorders whenever they share a gene. Folding it onto genes joins two genes whenever they share a disorder.');

mc('perq','Where in the human interaction network do most disease genes sit?',
[['At the periphery: mostly non-essential, with no tendency to be hubs',1,'Right. Damage to hubs tends to be lethal before it can be a disease.'],
 ['At the hubs, like essential genes',0,'Essential genes tend to be hubs; disease genes do not.'],
 ['Outside the network entirely',0,'They are part of it, just not at its centre.'],
 ['Evenly everywhere, with no pattern',0,'Goh and colleagues found a clear pattern.']],
'What would happen to an embryo with a broken hub?',
'Mutations in hubs are often lethal and are removed from the population. Disease genes are mostly non-essential and peripheral; only 398 of 1,777 were also essential.');

nm('coreq',[[3,12],[8,4],[6,4],[2,9]],(o,i)=>({
 q:`<p>A node of a module has ${i} edges to other members and ${o} edges leaving the module. What is its CoreScore? Give two decimal places.</p>`,
 a:+(o/i).toFixed(3),tol:.006,
 w:[[+(i/(o||1)).toFixed(3),'The score is outgoing over internal, not the other way round.'],[+(o/(o+i)).toFixed(3),'Divide by the internal edges only.'],[o,'Divide by the internal edges.']],
 h:'Outgoing edges divided by internal edges. Lower is more core.',
 s:`<p>$${o}/${i}=${r(o/i,2)}$.</p>`}));

group('Compute');
num('Conductance','measures',[[12,40,200],[30,90,300],[8,60,120]],(cut,vs,tot)=>({
 q:`<p>A group of genes has a volume (sum of degrees) of ${vs}, the whole network has ${tot}, and ${cut} edges leave the group. What is the group\u2019s conductance? Give three decimal places.</p>`,
 a:+(cut/Math.min(vs,tot-vs)).toFixed(3),tol:.002,
 w:[[+(cut/tot).toFixed(3),'Divide by the smaller of the two volumes, not the total.'],[+(cut/Math.max(vs,tot-vs)).toFixed(3),'The smaller of the two volumes.'],[+((vs-cut)/vs).toFixed(3),'Conductance counts the edges that leave.']],
 h:'Edges leaving, over the smaller volume.',
 s:`<p>$${cut}/\\min(${vs},${tot-vs})=${r(cut/Math.min(vs,tot-vs),3)}$.</p>`}));

num('Giant component, real against random','found',[[516,643,16]],(a,mu,sd)=>({
 q:`<p>The giant component of the human disease network holds ${a} disorders; randomised networks give ${mu} ± ${sd}. How many standard deviations below the random mean is the real value? Give one decimal place.</p>`,
 a:+((mu-a)/sd).toFixed(3),tol:.06,
 w:[[mu-a,'Divide by the standard deviation.'],[+((mu-a)/mu).toFixed(3),'That is a relative difference, not standard deviations.'],[+((a-mu)/sd).toFixed(3),'The question asks how far below, as a positive number.']],
 h:'Difference over the spread.',
 s:`<p>$(${mu}-${a})/${sd}\\approx${r((mu-a)/sd,1)}$: the real network is far more clustered than chance.</p>`}));

group('Understand');
multiq('The diseasome','bip','Which statements about the diseasome are true?',
[['It is a bipartite graph',1],['In the disease network, two disorders are joined if they share a gene',1],['In the disease gene network the nodes are genes',1],['It is a hypergraph',0],['Disorders are joined directly to each other in the original graph',0]],
'Two kinds of node, edges only between kinds.',
'The diseasome joins disorders to genes only. Its two projections join disorders through shared genes and genes through shared disorders.');

mcq('No ground truth','challenge','How were modules scored in the DREAM disease module challenge?',
[['By enrichment for genes from 180 association studies the teams never saw',1,'Right. Independent evidence.'],
 ['By their modularity',0,'That would reward the measure, not the biology.'],
 ['By comparison with known disease modules',0,'No such answer key existed.'],
 ['By their size',0,'Size was constrained, not scored.']],
'What evidence was used that the methods could not have seen?',
'With no known answer, modules were tested against genome-wide association results: a good module should be enriched for genes linked to some trait.');

mcq('Persistent communities','core','Why drop 1 per cent of edges a hundred times and rerun the clustering?',
[['To keep only communities that do not depend on a few edges',1,'Right. Robust groups survive small changes.'],
 ['To speed up the algorithm',0,'It costs a hundred times more work.'],
 ['To remove false positive interactions for good',0,'The edges are dropped only temporarily, at random.'],
 ['To make the modules larger',0,'It usually makes the confident core smaller.']],
'If a community changes when 1 per cent of edges vanish, how much should you trust it?',
'Interaction data are noisy, so a community that falls apart when a few edges change is fragile. Groupings that persist across many perturbed copies are the trustworthy core.');
// worked problems: the same kind with a twist
const pz=(q,a,w,h,s,tol)=>({q:`<p>${q}</p>`.replace('<p></p>',''),a,w,h,s:`<p>${s}.</p>`,...(tol?{tol}:{})});
nm('p_project',[[3,[['a','b'],['b','c'],['c','d'],['a','d']]],[2,[['a','b'],['a','c'],['a','d']]],[1,[['a','b'],['c','d'],['d','e']]]],(k,L)=>{let n=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(L[i].some(x=>L[j].includes(x)))n++;return pz(`Diseases have these genes: ${L.map((g,i)=>(i+1)+': '+g.join(', ')).join('; ')}. How many edges does the network of diseases have?`,n,[[L.length*(L.length-1)/2===n?0:L.length*(L.length-1)/2,'Only diseases with a common gene are linked.'],[n+1,'Check each pair of diseases once.']],'Go through all pairs of diseases.',`$${n}$ pairs share a gene`,.1)});
mc('p_lose','In the network of genes, a, b and c form a triangle. What can the disease network behind it look like?',[['One disease with all three genes, or three diseases with two genes each',1,'Right. The projection does not tell them apart.'],['It must be one disease',0,'Three diseases with ab, bc and ac give the same triangle.'],['It must be three diseases',0,'One disease with a, b and c is enough.'],['There can be no common disease',0,'Each edge needs one.']],'How can each of the three edges arise?','Different originals can have the same projection.');
mc('p_place','Why are few inherited diseases caused by genes that are hubs in all tissues?',[['A severe defect in such a gene often prevents life from the start',1,'Right. So it is not seen as a disease.'],['Hubs never mutate',0,'They mutate like others.'],['Hubs have no function',0,'They have many partners because they do a lot.'],['Nobody has measured hubs',0,'They are the best studied proteins.']],'What happens to an embryo?','Mutations that appear later in life, as in cancer, do hit hubs more often.');
nm('p_module',[[20,200,5000],[15,300,9000],[40,50,10000]],(k,a,n)=>pz(`A network has $${n}$ genes, of which $${a}$ are linked to a disease. How many do you expect by chance in a group of $${k}$ genes?`,k*a/n,[[a/n,'Multiply by the size of the group.'],[k/a,'Share of disease genes times size of the group.']],'Share times size.',`$${k}\\cdot${a}/${n}=${r(k*a/n)}$`,.006));
};
