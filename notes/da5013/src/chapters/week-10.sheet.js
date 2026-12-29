const mem={
 task:'[[YOLO labels are normalised centre and size. ~~ YOLO labels normalised centre aur size.]]',
 iou:'[[Overlap over union. ~~ Overlap bataa union.]]',
 nms:'[[Keep the best, drop heavy overlaps. ~~ Best rakho, zyada overlap hatao.]]',
 rcnn:'[[Two stage: propose, then classify; RoI pooling fixes size. ~~ Do stage: propose phir classify; RoI pooling size fix.]]',
 yolo:'[[One pass, fast. ~~ Ek pass, tez.]]',
 imbalance:'[[Augment, reweight, focal loss. ~~ Augment, weight, focal loss.]]'};
module.exports={mem,sheet:[['Detection',[
 ['Boxes','[[formats ~~ formats]]','x_{left}=(c_x-w/2)W','task','task'],
 ['IoU','[[match ~~ match]]','\\dfrac{|A\\cap B|}{|A\\cup B|}','iou','iou'],
 ['NMS','[[duplicates ~~ duplicates]]','=by score and IoU','nms','nms'],
 ['Faster R-CNN','[[two stage ~~ do stage]]','=RPN, RoI pooling','rcnn','rcnn'],
 ['YOLO','[[one stage ~~ ek stage]]','=conf, iou, data.yaml','yolo','yolo'],
 ['Imbalance','[[rare classes ~~ durlabh]]','=focal loss','imbalance','imbalance']]]],
mistakes:['[[Adding the areas without subtracting the overlap. ~~ Overlap ghataye bina area jodna.]]','[[Reading a centre as a corner. ~~ Centre ko corner padhna.]]','[[Saying YOLO uses a region proposal network. ~~ YOLO mein RPN kehna.]]']};
