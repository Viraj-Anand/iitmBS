const mem={
 formats:'[[Fixed fields per row for CSV; anything else needs parsing. ~~ CSV mein har row ke tay fields; baaki parse karo.]]',
 extract:'[[Safe if history stays; unsafe if it is overwritten or deleted. ~~ History rahe to safe; overwrite ya delete to nahi.]]',
 cdc:'[[Log of changes replayed gives the snapshot. ~~ Badlaav ka log chalao to snapshot.]]'};
module.exports={mem,sheet:[['Pipelines',[
 ['Formats','[[choose a file type ~~ file type chuno]]','=CSV, JSON, Parquet','formats','formats'],
 ['Stores','[[raw or modelled ~~ kaccha ya modelled]]','=lake, warehouse','[[Metadata keeps a lake usable. ~~ Metadata se lake kaam ka rehta hai.]]','stores'],
 ['Extraction','[[periodic reads ~~ samay-samay par padhna]]','=append only or SCD type 2','extract','extract'],
 ['CDC','[[every change ~~ har badlaav]]','=insert, update, delete events','cdc','cdc']]]],
mistakes:['[[Reading key and value lines as CSV. ~~ Key-value lines ko CSV padhna.]]','[[Assuming a daily extract sees values that were overwritten. ~~ Ye maanna ki daily extract overwrite hui values dekh lega.]]','[[Rebuilding a DataFrame from an RDD without the schema. ~~ Schema ke bina RDD se DataFrame.]]']};
