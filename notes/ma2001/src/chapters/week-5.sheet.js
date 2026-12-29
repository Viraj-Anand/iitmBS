const mem={
 pigeon:'[[n in k boxes: some box has ceiling n over k. ~~ n cheez k dabbe: kisi mein ceiling n/k.]]',
 use:'[[Name the boxes so that a shared box finishes the proof. ~~ Aise dabbe chuno ki saajha dabba proof poora kare.]]',
 sieve:'[[Strike from p squared, up to root n. ~~ p square se kaato, root n tak.]]',
 gaps:'[[Gaps can be arbitrarily long. ~~ Gap kitna bhi lamba.]]'};
module.exports={mem,sheet:[['Pigeonhole',[
 ['Principle','[[existence ~~ astitva]]','\\lceil n/k\\rceil','pigeon','pigeon'],
 ['Boxes','[[method ~~ tareeka]]','=remainders, odd parts','use','use'],
 ['Sieve','[[primes ~~ primes]]','p\\le\\sqrt n','sieve','sieve'],
 ['Density','[[PNT ~~ PNT]]','\\pi(n)\\approx n/\\ln n','gaps','gaps']]]],
mistakes:['[[Rounding down instead of up. ~~ Upar ke bajaye neeche round.]]','[[Not stating what the boxes are. ~~ Dabbe batana bhoolna.]]','[[Thinking long gaps mean primes end. ~~ Lambe gap se primes khatam maanna.]]']};
