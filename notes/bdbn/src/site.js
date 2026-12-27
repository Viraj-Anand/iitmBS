// Everything that belongs to one site. key: short prefix for what the browser remembers (theme, progress), different for every site.
module.exports={
 name:'Big data and biological networks',key:'bdbn',
 desc:'Interactive notes on biological data and networks: omics, graphs, communities, embeddings and graph neural networks.',
 intro:'Interactive notes on biological data and the networks built from it. Change the numbers, make a guess before each demo, and answer the questions as you read.',
 links:[['Weeks','#chapters'],['Cheat sheet','cheat-all.html'],['Interview','interview.html'],['Advanced','advanced.html']],
 // weeks as in the lectures. beyond: chapters the lectures do not have
 weeks:[[1,['big','gene','omics']],[2,['seq','gwas','expr']],[3,['graphs','central']],[4,['models','lethal']],[5,['communities','motifs','disease']],[6,['grn','metabolic','microbes','spread']],[7,['assembly','debruijn','grid']],[8,['align','embed']],[9,['factor','walks']],[10,['edges','neural']],[11,['filters']],[12,['pooling','drugs']]],
 beyond:['attention','data','today'],
 // the panel on the right of the landing page, drawn by src/game.js into #game. null: no panel
 play:{title:'Knock out a protein',text:'Nine proteins, one removal. Which one breaks the cell?'}};
