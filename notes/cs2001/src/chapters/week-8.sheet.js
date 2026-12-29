const mem={
 storage:'[[Cache and RAM forget, disk and tape remember. ~~ Cache aur RAM bhool jaate hain, disk aur tape yaad rakhte hain.]]',
 disk:'[[Seek, half a turn, then transfer. ~~ Seek, aadha chakkar, phir transfer.]]',
 replace:'[[LRU: oldest use. MRU: newest use. FIFO: oldest arrival. ~~ LRU: sabse purana use. MRU: sabse naya. FIFO: sabse pehle aaya.]]',
 bst:'[[Smaller left, larger right; the order of insertion shapes the tree. ~~ Chhota baayein, bada daayein; insert ka kram shape banata hai.]]'};
module.exports={mem,sheet:[['Disk',[
 ['Capacity','[[size ~~ size]]','P\\times S\\times T\\times s\\times b','[[platters, surfaces, tracks, sectors, bytes. ~~ platters, surfaces, tracks, sectors, bytes.]]','disk'],
 ['Latency','[[average ~~ average]]','\\dfrac{60000}{2\\cdot rpm}\\ \\text{ms}','disk','disk'],
 ['Access time','[[one block ~~ ek block]]','t_{seek}+t_{rot}+t_{transfer}','[[Scattered blocks pay seek and latency each time. ~~ Bikhre blocks par har baar seek aur latency.]]','disk']]],
 ['Buffer and structures',[
 ['Replacement','[[which leaves ~~ kaun nikle]]','=LRU, MRU, FIFO','replace','buffer'],
 ['BST','[[ordered tree ~~ sorted tree]]','=height depends on insert order','bst','trees'],
 ['Storage','[[hierarchy ~~ hierarchy]]','=cache, memory, flash, disk, optical, tape','storage','storage']]]],
mistakes:['[[Using a full turn as the average latency. ~~ Average latency ke liye poora chakkar lena.]]','[[Confusing LRU with FIFO after a hit. ~~ Hit ke baad LRU aur FIFO ko ek samajhna.]]','[[Counting levels when height means edges, or the reverse: read the question. ~~ Height edges mein hai ya levels mein, sawaal padho.]]']};
