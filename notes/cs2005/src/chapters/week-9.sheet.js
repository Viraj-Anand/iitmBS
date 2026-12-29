const mem={streams:'[[No terminal, no work. ~~ Terminal nahi to kaam nahi.]]',optional:'[[of refuses null, ofNullable accepts it. ~~ of null nahi leta, ofNullable leta hai.]]',collect:'[[groupingBy: keys that occur. partitioningBy: true and false. ~~ groupingBy: jo keys aayin. partitioningBy: true aur false.]]',io:'[[Bytes for streams, characters for readers. ~~ Streams mein bytes, readers mein characters.]]',serial:'[[transient and static are not saved. ~~ transient aur static save nahi hote.]]'};
module.exports={mem,sheet:[['Streams',[
 ['Pipeline','[[source to result ~~ source se result]]','=source, lazy steps, one terminal','streams','streams'],
 ['Optional','[[value or empty ~~ value ya khaali]]','=of, ofNullable, orElse, ifPresent, map','optional','optional'],
 ['Collectors','[[gather ~~ sameto]]','=toList, joining, toMap, groupingBy, partitioningBy','collect','collect']]],
 ['Input and output',[
 ['Files','[[bytes and text ~~ bytes aur text]]','=InputStream, OutputStream, Reader, Writer; append with true','io','io'],
 ['Serialization','[[save objects ~~ objects save]]','=Serializable, writeObject, readObject, transient','serial','serial']]]],
mistakes:['[[Reusing a stream after its terminal operation. ~~ Terminal ke baad wahi stream dobara.]]','[[Calling get on an empty Optional. ~~ Khaali Optional par get.]]','[[Expecting a transient value back. ~~ transient value wapas milne ki umeed.]]']};
