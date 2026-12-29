const mem={
 image:'[[Array shape is (H, W, 3). Tensor is (3, H, W). OpenCV is BGR. ~~ Array shape (H, W, 3). Tensor (3, H, W). OpenCV BGR.]]',
 tasks:'[[Label, box, pixel class, object mask. ~~ Label, box, pixel class, object mask.]]',
 patch:'[[(H over P) squared patches, plus 1 class token. ~~ (H bataa P) ka square patches, plus 1 class token.]]'};
module.exports={mem,sheet:[['Images',[
 ['Pixel range','[[8-bit ~~ 8-bit]]','=0 black, 255 white','image','image'],
 ['Resize','[[OpenCV ~~ OpenCV]]','=cv2.resize(img, (width, height))','[[Order is swapped against shape. ~~ Shape se kram ulta.]]','image'],
 ['Augment','[[training only ~~ sirf training]]','=flip, rotate, crop, colour','[[More variety, less overfit. ~~ Zyada variety, kam overfit.]]','augment']]],
 ['Models',[
 ['Tasks','[[what output? ~~ output kya?]]','=classify, detect, segment','tasks','tasks'],
 ['NMS','[[detection ~~ detection]]','=keep best box, drop high IoU','[[Repeat on the rest. ~~ Baaki par dohrao.]]','yolo'],
 ['Transfer','[[little data ~~ kam data]]','=freeze body, new head','[[Unfreeze later, small rate. ~~ Baad mein unfreeze, chhoti rate.]]','transfer'],
 ['ViT patches','[[sequence length ~~ sequence length]]','N=(H/P)^2+1','patch','vit']]]],
mistakes:['[[Giving resize the shape order (height, width). ~~ resize ko (height, width) dena.]]','[[Forgetting the class token in the ViT count. ~~ ViT ginti mein class token bhoolna.]]','[[Augmenting the test set. ~~ Test set augment karna.]]']};
