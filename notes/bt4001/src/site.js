// Everything that belongs to one site. key: short prefix for what the browser remembers (theme, progress), different for every site.
module.exports={
 name:'Algorithmic thinking in bioinformatics',key:'atb',
 desc:'Interactive notes on algorithms in bioinformatics, from k-mers and genome assembly to motifs, trees and genome rearrangements, with demos, real cases and interview questions.',
 intro:'Learn how computers read DNA, with examples to try out and questions to check yourself. No biology is needed to begin. Change the letters, make a guess before each demo, and answer questions as you read.',
 links:[['Weeks','#chapters'],['Cheat sheet','cheat-all.html'],['Interview','interview.html'],['Advanced','advanced.html']],
 // weeks as in the lectures. beyond: chapters the lectures do not have
 weeks:[[1,['dna']],[2,['signals']],[3,['assembly','pairs']],[4,['origin','global','local','saving']],[5,['distance','nj','parsimony']],[6,['suffix','bwt']],[7,['kmeans','mixtures']],[8,['motifs','gibbs']],[9,['em']],[10,['deepbind']],[11,['peptides']],[12,['rearrange']]],
 beyond:['hmm','today'],
 play:null,
 problems:[]};
