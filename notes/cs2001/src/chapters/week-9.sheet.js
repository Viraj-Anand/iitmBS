const mem={
 dense:'[[Sorted file: sparse is enough. Unsorted: dense. ~~ Sorted file: sparse kaafi. Unsorted: dense.]]',
 blocks:'[[Entries per block down, blocks up. ~~ Entries per block neeche round, blocks upar.]]',
 bptree:'[[Leaf copies up, inner node moves up. ~~ Leaf upar copy karti hai, inner node move.]]',
 hash:'[[Hash for equal, tree for range. ~~ Barabar ke liye hash, range ke liye tree.]]',
 bitmap:'[[Few values, many reads: bitmap. ~~ Kam values, zyada reads: bitmap.]]'};
module.exports={mem,sheet:[['Indexes',[
 ['Dense, sparse','[[entries ~~ entries]]','=every key vs one per block','dense','index'],
 ['Blocking factor','[[size ~~ size]]','\\lfloor B/(k+p)\\rfloor','blocks','blocks'],
 ['Block count','[[one level ~~ ek level]]','\\lceil n/f\\rceil','[[Repeat until 1. ~~ 1 hone tak dohrao.]]','blocks']]],
 ['Trees and hashing',[
 ['B+ tree order n','[[balanced ~~ balanced]]','\\lceil n/2\\rceil\\le\\text{children}\\le n','bptree','bptree'],
 ['Hashing','[[equality ~~ equality]]','=static buckets or extendible directory','hash','hash'],
 ['Bitmap','[[few values ~~ kam values]]','=AND, OR, NOT of bit strings','bitmap','bitmap']]]],
mistakes:['[[Removing the copied key from a B+ tree leaf. ~~ Upar copy ki hui key ko leaf se hata dena.]]','[[Rounding the blocking factor up. ~~ Blocking factor upar round karna.]]','[[Using a hash index for a range query. ~~ Range query ke liye hash index.]]']};
