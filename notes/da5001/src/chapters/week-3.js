(()=>{
  pickshow('d-csv',[['A',0],['B',1],['C',2]],v=>({pre:['name,city\nAsha,Patna\n"Rao, K",Pune','name:Asha,city:Patna\nname:Ravi,city:Pune','name,city\nAsha,Patna\nRavi'][v],
    note:[L('Valid: the comma inside quotes is part of the field.','Sahi: quotes ke andar ka comma field ka hissa hai.'),L('Not a CSV table: each line holds key and value pairs. Parse it first.','CSV table nahi: har line mein key-value pairs. Pehle parse karo.'),L('Invalid: the last record has fewer fields.','Galat: aakhri record mein kam fields.')][v]}));
  sorter('d-extract',[['Nothing is missed','Kuch nahi chhootta'],['Data can be lost','Data kho sakta hai']],[
    ['A log file to which processes only append.','Aisa log jisme processes sirf append karte hain.',0,'Old lines stay.','Purani lines rehti hain.'],
    ['A stock table that stores only the current price.','Table jo sirf abhi ka price rakhti hai.',1,'Prices between runs are overwritten.','Beech ke prices overwrite ho jaate hain.'],
    ['Prices kept as SCD type 2 rows.','Prices SCD type 2 rows mein.',0,'History is kept.','History bachi hai.'],
    ['An archive of old census files.','Purani census files ka archive.',0,'It does not change.','Badalta nahi.'],
    ['A shopping cart table where removed items are deleted.','Cart table jahan hataaye items delete hote hain.',1,'Deleted rows are gone.','Delete hui rows gayab.']]);
})();
