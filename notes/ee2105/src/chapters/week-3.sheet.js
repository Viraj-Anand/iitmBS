const mem={meter:"[[Voltmeter in parallel, ammeter in series. ~~ Voltmeter parallel, ammeter series.]]",
scope:"[[Rise time is 0.35 over bandwidth. ~~ Rise time 0.35/BW.]]",
spectrum:"[[Time view, frequency view, logic view. ~~ Time, frequency, logic view.]]",
fft:"[[Sample more than twice; average by root K. ~~ Dugne se zyada sample; average root K.]]"};
module.exports={mem,sheet:[["Instruments",[["Loading", "[[divider]]", "R_{in}/(R_{in}+R_s)", "meter", "meter"], ["Rise time", "[[scope]]", "0.35/BW", "scope", "scope"], ["FFT bin", "[[spacing]]", "f_s/N", "fft", "fft"], ["Nyquist", "[[sampling]]", "f_s>2f_{max}", "fft", "fft"]]]],mistakes:["[[Connecting an ammeter across a supply. ~~ Ammeter ko supply ke across lagana.]]", "[[Expecting averaging 100 readings to cut noise 100 times. ~~ 100 average se 100 guna noise kam maanna.]]"]};
