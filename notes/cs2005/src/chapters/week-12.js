sorter('d-match',[['ActionListener'],['MouseListener'],['WindowListener'],['KeyListener']],[
 ['A JButton is clicked and you want to save a form.','JButton click hua aur form save karna hai.',0,'A button fires an ActionEvent.','Button ActionEvent deta hai.'],
 ['The window close icon is pressed and you want to ask before leaving.','Window band icon dabaya, jaane se pehle poochna hai.',2,'windowClosing belongs to WindowListener.','windowClosing WindowListener ka hai.'],
 ['The pointer enters a panel and its colour should change.','Pointer panel mein aaya, rang badalna hai.',1,'mouseEntered is a mouse event.','mouseEntered mouse event hai.'],
 ['Each arrow key should move a dot.','Har arrow key se dot hile.',3,'Key presses go to a KeyListener.','Key press KeyListener ko jaata hai.'],
 ['Enter is pressed in a JTextField.','JTextField mein Enter dabaya.',0,'A text field fires an ActionEvent on Enter.','Text field Enter par ActionEvent deta hai.']]);
(()=>{
  const reg={red:true,blue:false};let colour='grey';const out=el('div'),m=say();
  function press(c){if(reg[c])colour=c;draw(reg[c]?L(`${c} has a listener, so actionPerformed ran.`,`${c} par listener hai, to actionPerformed chala.`):L(`${c} has no listener: the click does nothing.`,`${c} par listener nahi: click se kuch nahi.`))}
  function draw(msg){out.replaceChildren(...Object.keys(reg).map(c=>row(el('span',{class:'lab',text:c+'.addActionListener(this)'}),choice(c,[[L('written','likha'),true],[L('missing','nahi likha'),false]],reg[c],v=>{reg[c]=v;draw()}))),row(btn('Red',()=>press('red')),btn('Blue',()=>press('blue'))),tbl([L('panel background','panel ka rang')],[[colour]]));m.textContent=msg||L('Click a button.','Button dabao.')}
  body('d-panel').append(out,m);onLang(()=>draw());
})();
