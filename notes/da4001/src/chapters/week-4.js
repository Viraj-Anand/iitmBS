(()=>{
  sorter('d-task',[['Classification'],['Detection'],['Semantic segmentation'],['Instance segmentation']],[
    ['The whole photo is tagged "beach".','Poori photo par tag "beach".',0,'One label for the image.','Image ka ek label.'],
    ['Boxes are drawn around two scooters and a dog.','Do scooter aur ek kutte ke charon taraf boxes.',1,'Boxes with labels.','Label wale boxes.'],
    ['Every pixel is painted road, sky or tree. All cars share one colour.','Har pixel road, sky ya tree rang diya. Saari cars ek hi rang mein.',2,'A class per pixel, objects are not separated.','Har pixel ki class, objects alag nahi.'],
    ['Each of three people gets a separate pixel mask.','Teen logon mein har ek ka alag pixel mask.',3,'A mask per object.','Har object ka mask.'],
    ['An X-ray is marked "fracture" or "normal".','X-ray par "fracture" ya "normal".',0,'One decision for the image.','Image ka ek faisla.'],
    ['A shop camera returns the position of each bottle on the shelf as a rectangle.','Dukaan ka camera har bottle ki jagah rectangle mein deta hai.',1,'Position as a box.','Jagah box mein.']]);
  calc('d-patch',[['image side',128,512,32,224],['patch side',8,32,8,16]],([H,P])=>{const n=Math.floor(H/P)**2;return{head:['quantity','value'],rows:[['patches',n],['with class token',n+1],['numbers in one RGB patch',P*P*3]],
    note:H%P?L('The image side is not a multiple of the patch side, so it must be resized or padded.','Image side patch side ka multiple nahi hai, resize ya padding chahiye.'):L(`${H/P} patches along each side.`,`Har side par ${H/P} patches.`)}});
})();
