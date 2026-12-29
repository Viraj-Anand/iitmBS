const mem={
 cues:'[[Size, occlusion, perspective, texture, shading. ~~ Size, occlusion, perspective, texture, shading.]]',
 stereo:'[[Depth = f B / disparity. ~~ Depth = f B / disparity.]]',
 upsample:'[[(n - 1) s - 2p + k. ~~ (n - 1) s - 2p + k.]]',
 unet:'[[Skip connections concatenate same size maps. ~~ Skip connections same size maps jodte.]]',
 selfsup:'[[Reconstruct the other view; no depth labels. ~~ Doosra view dobara banao; depth labels nahi.]]'};
module.exports={mem,sheet:[['Depth',[
 ['Cues','[[monocular ~~ monocular]]','=single image hints','cues','cues'],
 ['Stereo','[[two views ~~ do views]]','Z=fB/d','stereo','stereo'],
 ['Upsampling','[[decoder ~~ decoder]]','(n-1)s-2p+k','upsample','upsample'],
 ['U-Net','[[skips ~~ skips]]','=concat encoder maps','unet','unet'],
 ['Self supervised','[[loss ~~ loss]]','=photometric, LR consistency','selfsup','selfsup']]]],
mistakes:['[[Making depth proportional to disparity. ~~ Depth ko disparity ke anupaat mein.]]','[[Mixing convolution and transposed convolution formulas. ~~ Dono convolution formulas milana.]]','[[Calling disparity a monocular cue. ~~ Disparity ko monocular cue kehna.]]']};
