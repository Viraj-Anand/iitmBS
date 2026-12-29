const mem={
 primes:'[[Infinitely many; test up to the square root. ~~ Anant; square root tak jaancho.]]',
 fta:'[[Unique factorisation; divisors multiply (a + 1). ~~ Unique factorisation; divisors (a + 1) ka guna.]]',
 mod:'[[Add and multiply freely; divide only by coprimes. ~~ Jodo-guna karo; bhaag sirf coprime se.]]',
 fermat:'[[Reduce exponents modulo p - 1. ~~ Exponent mod p - 1.]]',
 incexc:'[[Add, subtract pairs, add triples. ~~ Jodo, jodiyan ghatao, teeno jodo.]]'};
module.exports={mem,sheet:[['Primes and remainders',[
 ['Primes','[[existence ~~ astitva]]','=product plus 1','primes','primes'],
 ['Divisors','[[count ~~ ginti]]','\\prod(a_i+1)','fta','fta'],
 ['Congruence','[[remainders ~~ remainders]]','m\\mid a-b','mod','mod'],
 ['Fermat','[[powers ~~ powers]]','a^{p-1}\\equiv1','fermat','fermat'],
 ['Union','[[counting ~~ ginti]]','\\sum|A|-\\sum|A\\cap B|+\\dots','incexc','incexc']]]],
mistakes:['[[Using Fermat with a composite modulus. ~~ Composite modulus par Fermat.]]','[[Cancelling a factor that shares a divisor with m. ~~ m se common factor wala cancel.]]','[[Forgetting the triple overlap. ~~ Teeno wala overlap bhoolna.]]']};
