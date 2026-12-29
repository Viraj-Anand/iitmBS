const mem={exceptions:'[[Checked: catch or declare. Runtime: your bug. ~~ Checked: pakdo ya batao. Runtime: aapka bug.]]',flow:'[[First matching catch, then finally, always. ~~ Pehla match catch, phir finally, hamesha.]]',custom:'[[throw raises, throws declares. ~~ throw phenke, throws bataye.]]',assert:'[[Assertions sleep until -ea. ~~ -ea tak assertions soye rehte hain.]]',packages:'[[Import names, not rights. ~~ Import naam deta hai, haq nahi.]]',logging:'[[A logger passes its level and above. ~~ Logger apna level aur upar wale deta hai.]]'};
module.exports={mem,sheet:[['Errors',[
 ['Hierarchy','[[families ~~ parivaar]]','=Throwable: Error, Exception: RuntimeException','exceptions','exceptions'],
 ['try blocks','[[path ~~ raasta]]','=specific catch first; finally always; try with resources','flow','flow'],
 ['Own exceptions','[[raise and chain ~~ phenko aur jodo]]','=throw, throws, getCause','custom','custom'],
 ['assert','[[check a belief ~~ vishwas jaancho]]','=assert c : msg; java -ea','assert','assert']]],
 ['Organising',[
 ['Packages','[[folders of classes ~~ classes ke folder]]','=package, import, default access','packages','packages'],
 ['Logging','[[levels ~~ levels]]','=SEVERE, WARNING, INFO, CONFIG, FINE, FINER, FINEST','logging','logging']]]],
mistakes:['[[Putting the general catch first. ~~ Aam catch pehle likhna.]]','[[Expecting assert to run without -ea. ~~ Bina -ea assert chalne ki umeed.]]','[[Thinking import gives access to package private members. ~~ Sochna ki import se package private dikhega.]]']};
