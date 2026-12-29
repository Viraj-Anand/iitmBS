module.exports=({group,num,mc})=>{
mc('sdd','[[An attribute that is computed only from the attributes of its own children is called... ~~ Ek attribute jo sirf apne children ke attributes se compute hota hai, use kya kehte hain?]]',[
 ['synthesized',1,'Right: synthesized attributes flow bottom-up, from children to parent.'],
 ['inherited',0,'Inherited attributes come from a parent or sibling, not from a non-terminal\u2019s own children.'],
 ['intrinsic',0,'That is not one of the two standard SDD attribute kinds.'],
 ['terminal',0,'Terminal describes a kind of grammar symbol, not a kind of attribute.']],
 '[[Which direction does a synthesized attribute flow? ~~ Synthesized attribute kis direction flow karta hai?]]','[[Bottom-up: from the children of a node up to the node itself. ~~ Bottom-up: node ke children se upar node tak.]]');
group('[[S-attributed or L-attributed? ~~ S-attributed ya L-attributed?]]');
mc('types','[[Why is int-to-float usually implicit but float-to-int usually not? ~~ int-se-float aam taur par implicit hai par float-se-int nahi, kyun?]]',[
 ['int-to-float never loses information (widening); float-to-int can lose the fractional part (narrowing)',1,'Right: this is exactly the safe-widening vs lossy-narrowing distinction.'],
 ['int is always a larger type than float in memory',0,'Storage size is not the deciding factor here; whether information can be lost is.'],
 ['float-to-int is not supported by any compiler',0,'It is supported - just not silently; it needs an explicit cast.'],
 ['both directions are always implicit in every language',0,'Most languages specifically require an explicit cast for the narrowing direction.']],
 '[[What could int-to-float ever lose? ~~ int-se-float mein kya kho sakta hai?]]','[[Nothing - every integer value is exactly representable as a float, so it is always safe. ~~ Kuch nahi - har integer value float mein exactly represent ho sakti hai, to ye hamesha safe hai.]]');
};
