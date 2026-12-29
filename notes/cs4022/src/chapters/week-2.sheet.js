module.exports={mem:{boot:'[[Only the boot core does one-time setup, every core sets up its own stack. ~~ Sirf boot core one-time setup karta hai, har core apna stack banata hai.]]',vm:'[[A process never sees a real physical address. ~~ Process kabhi asli physical address nahi dekhta.]]',pagetable:'[[Low bits are the offset and never change in translation. ~~ Neeche ke bits offset hain aur translation mein nahi badalte.]]'},
sheet:[['[[Virtual memory ~~ Virtual memory]]',[
['Entries (1 level)','[[page table size ~~ page table size]]','\\dfrac{\\text{VA space}}{\\text{page size}}','pagetable','pagetable'],
['Frames','[[physical pages ~~ physical pages]]','\\dfrac{\\text{physical memory}}{\\text{page size}}','pagetable','pagetable'],
['Offset bits','[[within a page ~~ page ke andar]]','=\\log_2(\\text{page size})','pagetable','pagetable'],
['Boot order','[[per core ~~ har core ke liye]]','=\\_entry\\to start()\\to main()','boot','boot']]]],
mistakes:['[[Dividing the exponents instead of the sizes they stand for. ~~ Sizes ki jagah unke exponents ko baant dena.]]','[[Forgetting to convert MiB or GiB to bytes before dividing by the page size. ~~ Page size se baantne se pehle MiB ya GiB ko bytes mein badalna bhool jaana.]]','[[Assuming every core shares one stack during boot. ~~ Ye maan lena ki boot ke waqt saare cores ek stack share karte hain.]]']};
