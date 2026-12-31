const mem={
 copy:'New strands grow from 5′ to 3′, so one of them comes in pieces.',
 read:'The RNA is the complement of the template and looks like the other strand.',
 make:'Three letters, one amino acid. AUG starts, three codons stop.',
 switch:'Same text everywhere, but not every page is open.'};
module.exports={mem,
sheet:[['Copying',[
 ['Base pairs','in both strands together','A=T,\\quad C=G','copy','strands'],
 ['Direction of a new strand','DNA and RNA','5\'\\to3\'','copy','lagging'],
 ['Lagging strand','each piece has its own primer','\\text{Okazaki fragments}','copy','lagging']]],
 ['Reading',[
 ['mRNA from the template','read from 3′ to 5′','A\\to U,\\ T\\to A,\\ C\\leftrightarrow G','read','template'],
 ['mRNA from the coding strand','same direction','T\\to U','read','template'],
 ['Preparing the mRNA','with a nucleus','\\text{cap, splicing, poly-A}','read','mature']]],
 ['Translating',[
 ['Codons','with four letters','4^3=64','make','codon'],
 ['Codons for amino acids','without the three stops','64-3=61','make','codon'],
 ['Start and stop','on the mRNA','\\text{AUG};\\ \\text{UAA, UAG, UGA}','make','codon'],
 ['Reading frames','three for each strand','2\\cdot3=6','make','frame']]]],
mistakes:['Writing T in an RNA.','Copying the template letter by letter instead of taking the complement.','Forgetting to turn the direction round when the template is given from 5′ to 3′.','Counting the stop codon as an amino acid.','Beginning at the first letter although AUG comes later.'],
map:['From DNA to protein',[
 ['l','Copying','copy',[['two strands','strands'],['the enzymes','fork'],['pieces','lagging']]],
 ['l','Reading','read',[['promoter','promoter'],['template','template'],['cap and tail','mature']]],
 ['r','Translating','make',[['codons','codon'],['tRNA','trna'],['frames','frame']]],
 ['r','Switching','switch',[['four places','levels'],['marks','marks']]]]]};
