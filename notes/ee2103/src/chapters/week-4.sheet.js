const mem={memory:"[[2 to the address bits, times width. ~~ 2^address bits guna width.]]",
decode:"[[Peripherals look like memory. ~~ Peripheral memory jaise dikhte.]]",
serial:"[[UART: ten bit times per byte. ~~ UART: har byte 10 bit time.]]",
bus:"[[Transfer only when valid and ready. ~~ valid aur ready dono par hi transfer.]]"};
module.exports={mem,sheet:[["Integration",[["Memory size", "[[bits]]", "2^a\\cdot d", "memory", "memory"], ["Memory map", "[[decode ~~ decode]]", "=[[high bits pick the device ~~ upar ke bits device chunte]]", "decode", "decode"], ["UART byte", "[[time ~~ time]]", "10/\\text{baud}", "serial", "serial"], ["Handshake", "[[transfer ~~ transfer]]", "=[[valid and ready ~~ valid aur ready]]", "bus", "bus"]]]],mistakes:["[[Expecting block RAM data in the same cycle. ~~ Block RAM ka data usi cycle mein maanna.]]", "[[Passing a multi-bit bus through simple synchronisers. ~~ Kai bit ki bus ko seedhe synchroniser se bhejna.]]"]};
