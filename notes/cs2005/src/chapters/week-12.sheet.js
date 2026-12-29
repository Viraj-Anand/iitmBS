const mem={events:'[[Build, register, wait. ~~ Banao, register karo, intezaar karo.]]',listeners:'[[getSource tells which one fired. ~~ getSource batata hai kisne bheja.]]',swing:'[[No addListener, no action. ~~ addListener nahi to action nahi.]]',layout:'[[Border: one per region. Flow: in a row. ~~ Border: region mein ek. Flow: qataar mein.]]'};
module.exports={mem,sheet:[['Events',[
 ['Model','[[source, event, listener ~~ source, event, listener]]','=callbacks on the event dispatch thread','events','events'],
 ['Listeners','[[who hears ~~ kaun sunta hai]]','=addActionListener, actionPerformed, getSource, adapters','listeners','listeners']]],
 ['Swing',[
 ['Components','[[window parts ~~ window ke hisse]]','=JFrame, JPanel, JButton, JLabel, JCheckBox, JTextField','swing','swing'],
 ['Layout and drawing','[[placing ~~ jagah]]','=FlowLayout, BorderLayout, paintComponent, repaint','layout','layout']]]],
mistakes:['[[Implementing a listener but never registering it. ~~ Listener banana par register na karna.]]','[[Doing slow work inside a listener. ~~ Listener mein dheema kaam.]]','[[Adding two components to the same border region. ~~ Ek hi border region mein do components.]]']};
