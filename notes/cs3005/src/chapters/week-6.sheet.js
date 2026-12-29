module.exports={mem:{ptr:'[[Ampersand takes the address, star goes there. ~~ Ampersand address leta hai, star wahan jaata hai.]]',param:'[[To change it, pass its address. ~~ Badalna hai to address bhejo.]]',endian:'[[Little end first in little-endian. ~~ Little-endian mein chhota sira pehle.]]'},
sheet:[['[[Pointers ~~ Pointers]]',[
['Address of','[[make a pointer ~~ pointer banao]]','=p = &x','ptr','pointers'],
['Dereference','[[read or write through p ~~ p ke through padho ya likho]]','=*p','ptr','pointers'],
['Pointer to pointer','[[two levels ~~ do level]]','=int **pp = &p; **pp','[[One star per level. ~~ Har level ka ek star.]]','pointers'],
['Swap','[[change caller values ~~ caller ki value badlo]]','=swap(&a, &b)','param','params'],
['Little-endian','[[byte order ~~ byte order]]','=least significant byte at lowest address','endian','endian'],
['Alignment','[[layout ~~ layout]]','=address is a multiple of the size','[[Padding may be added. ~~ Padding jud sakti hai.]]','align']]]],
mistakes:['[[Reading p = q as copying a value, when only the pointer changes. ~~ p = q ko value copy samajhna, jabki sirf pointer badalta hai.]]','[[Using a pointer that was never given an address. ~~ Bina address wala pointer use karna.]]','[[Reversing the digits inside a byte when changing endianness. Only the order of the bytes changes. ~~ Endianness mein byte ke andar ke digits ulat dena. Sirf bytes ka kram badalta hai.]]']};
