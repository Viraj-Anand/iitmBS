// Everything that belongs to this site. langs: texts are written as [[English ~~ Hinglish]] and a button switches.
module.exports={
 name:'Theory of Computation',key:'cs3021',langs:true,lib:['hero.js'],
 desc:'Interactive week by week notes on theory of computation in English and Hinglish: DFA, NFA, regular expressions, grammars, pushdown automata, Turing machines, decidability, reductions and NP-completeness.',
 intro:'[[Short notes for every week, with a machine to run and questions that explain your mistake. ~~ Har week ke chhote notes: chalane ko ek machine, aur sawaal jo galti samjhate hain.]]',
 links:[['Try it','#problems'],['Weeks','#chapters'],['PYQs','../../practice/?code=CS3021&exam=weekwise']],
 problems:[['[[Feed strings to a DFA ~~ DFA ko strings do]]','week-1:d-dfa'],['[[Lose the pumping game ~~ Pumping game mein phasao]]','week-3:d-pump'],['[[Fill a CYK triangle ~~ CYK trikon bharo]]','week-5:d-cyk'],['[[Run a Turing machine ~~ Turing machine chalao]]','week-6:d-tm'],['[[Flip the diagonal ~~ Diagonal palto]]','week-8:d-diag'],['[[Lay PCP tiles ~~ PCP tiles bichhao]]','week-9:d-pcp']]};
