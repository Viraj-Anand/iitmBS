module.exports=({group,num,mcq,mc})=>{
mc('boot','[[Why does every CPU core run its own copy of _entry and set up its own stack? ~~ Har CPU core apna _entry kyun chalata hai aur apna stack kyun banata hai?]]',[
 ['cores cannot share one stack since each can be at a different point in its own instructions',1,'Right. A shared stack would let one core overwrite another\u2019s saved registers.'],
 ['only one core is allowed to have a stack',0,'Every core needs its own stack to run any code at all.'],
 ['it saves memory',0,'Giving each core a stack costs a little memory, it does not save it.'],
 ['xv6 only supports one core, so this never happens',0,'xv6 is built to run on several cores at once.']],
 '[[What would go wrong if two cores wrote to the same stack? ~~ Do cores ek hi stack par likhein to kya hoga?]]','[[Each core would overwrite the other\u2019s saved state. ~~ Har core doosre ki saved state ko mita deta.]]');
group('[[Page tables ~~ Page tables]]');
num('Entries from a VA size','pagetable',[[32,12],[32,13],[36,12]],(va,pg)=>{const a=2**(va-pg);return{q:`[[A virtual address space is $2^{${va}}$ bytes and a page is $2^{${pg}}$ bytes. How many entries does a single-level page table need? ~~ Virtual address space $2^{${va}}$ bytes hai aur page $2^{${pg}}$ bytes. Single-level page table mein kitni entries chahiye?]]`,a,
 w:[[2**va,'Divide by the page size first.'],[va-pg,'Divide the sizes, do not subtract the exponents.']],h:'[[entries = VA space / page size. ~~ entries = VA space / page size.]]',s:`<p>2^${va} / 2^${pg} = 2^${va-pg} = ${a}.</p>`}});
num('Frames from physical memory','pagetable',[[128,12],[64,13],[256,12]],(mb,pg)=>{const a=(mb*2**20)/2**pg;return{q:`[[A system has ${mb} MiB of physical memory and a page size of $2^{${pg}}$ bytes. How many page frames does it have? ~~ System mein ${mb} MiB physical memory hai aur page size $2^{${pg}}$ bytes. Kitne page frames hain?]]`,a,
 w:[[mb,'Convert MiB to bytes before dividing.'],[a*2,'Check the page size exponent again.']],h:'[[frames = physical memory / page size. ~~ frames = physical memory / page size.]]',s:`<p>${mb}\u00d72^20 / 2^${pg} = ${a}.</p>`}});
mcq('Page size and offset bits','pagetable','[[If a page is $2^{13}$ bytes, how many low bits of a virtual address are the offset? ~~ Page $2^{13}$ bytes ho to virtual address ke kitne neeche wale bits offset hain?]]',[
 ['13',1,'Right: the offset needs enough bits to name every byte inside one page.'],['32',0,'That would be the whole address, not just the offset.'],['19',0,'That counts the page-number bits of a 32-bit address, not the offset.'],['1',0,'One bit could only tell apart 2 bytes.']],
 '[[How many bytes are in $2^{13}$, and how many bits name each one? ~~ $2^{13}$ mein kitne bytes hain, aur har ek ko naam dene ke liye kitne bits?]]','[[A page of $2^{13}$ bytes needs exactly 13 offset bits, one for each power of two inside it. ~~ $2^{13}$ bytes ke page ko theek 13 offset bits chahiye.]]');
};
