module.exports=({group,mc})=>{
mc('hidden','[[The hidden terminal problem happens when... ~~ Hidden terminal problem tab hoti hai jab...]]',[
 ['two senders that cannot hear each other both transmit to the same receiver at once',1,'Right: neither sender can detect the collision happening at the shared receiver.'],
 ['a sender transmits with no receiver in range',0,'That is a range problem, not the hidden terminal scenario.'],
 ['two receivers try to listen to the same sender',0,'The problem is about two senders colliding at one receiver, not two receivers.'],
 ['the channel is completely silent',0,'A silent channel has no collision risk at all.']],
 '[[Picture A and C either side of B. ~~ A aur C ko B ke do taraf socho.]]','[[Out of each other\u2019s range but both in range of B - that is the hidden terminal setup. ~~ Ek doosre ki range se bahar par dono B ki range mein - yahi hidden terminal setup hai.]]');
group('[[Wireless access ~~ Wireless access]]');
mc('ca','[[Wireless LANs use CSMA/CA with ACKs mainly because... ~~ Wireless LANs CSMA/CA aur ACKs istemal karte hain mukhya roop se kyunki...]]',[
 ['a sender cannot reliably detect a collision at the receiver while transmitting',1,'Right: so instead of detecting collisions, it avoids them and confirms success with an ACK.'],
 ['wireless frames are always larger than wired ones',0,'Frame size is not the reason for CSMA/CA; the physics of radio sensing is.'],
 ['wireless channels never experience collisions',0,'Collisions can still happen; CSMA/CA just tries to make them less likely and recover via ACKs.'],
 ['ACKs are required by law for radio transmissions',0,'ACKs are a protocol design choice to confirm delivery, not a legal requirement.']],
 '[[Why can\'t a radio hear a collision while sending? ~~ Radio bhejte waqt collision kyun nahi sun sakta?]]','[[Its own strong transmitted signal drowns out everything else it might otherwise detect. ~~ Uska apna strong transmitted signal baaki sab kuch dabaa deta hai jo ye detect kar sakta tha.]]');
};
