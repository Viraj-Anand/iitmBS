play('d-html',[{n:'Page',c:`<h1>Tea house</h1>
<p>Open   every
day.</p>
<ol type="i" start="4">
  <li>Black tea</li>
  <li>Green tea</li>
</ol>
<a href="#order">To the order</a>
<table border="1">
  <tr><th colspan="2">Prices</th></tr>
  <tr><td>Cup</td><td>₹20</td></tr>
</table>`,t:'Try: type="A", a third row, a second colspan. What happens to the spaces in "Open   every day"?'},{n:'Form',c:`<form>
  <label>Name <input name="who" required placeholder="Asha"></label><br>
  <input type="radio" name="size" value="s"> small
  <input type="radio" name="size" value="l"> large<br>
  <input type="checkbox" name="milk" value="yes"> milk<br>
  <button>Send</button>
</form>
<script>
document.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  console.log('sent: ' + new URLSearchParams(new FormData(e.target)));
});
<\/script>`,t:'Send it with and without the ticks. Then give the two radio buttons different names.'}]);
look('d-l1',[
{n:'List',c:`<ol type="A" start="2">
  <li>one</li>
  <li>two
    <ol><li>in</li></ol>
  </li>
</ol>`,q:'How is the item "in" labelled?',o:[['1.',1,'The inner list counts anew with the default type.'],['A.',0,'The type is not taken over.'],['B.',0,'Neither start nor type is taken over.'],['C.1',0,'HTML does not join the numbers.']],s:['The outer list counts B, C.','The inner one is a new list with its own settings: 1.'],v:["getComputedStyle(document.querySelector('ol ol')).listStyleType+document.querySelector('ol ol').start",'decimal1']},
{n:'Spaces',c:`<p>red
   blue</p><p>green<br>white</p>`,q:'How many lines of text appear?',o:[['3',1,'The line break in the code is only a space, br is a real one.'],['4',0,'The break after "red" is not shown.'],['2',0,'br starts a new line.'],['1',0,'Each paragraph starts a new line.']],s:['First paragraph: "red blue", one line.','Second: green, then white.'],v:["document.body.innerText.trim().split(/\\n+/).length",3]},
{n:'Table',c:`<table border="1">
  <tr><td rowspan="2">A</td><td>B</td></tr>
  <tr><td>C</td></tr>
</table>`,q:'Where is C?',o:[['Below B',1,'A takes the first place in both rows.'],['Below A',0,'That place is taken by A.'],['Right of B',0,'A new tr starts a new row.'],['It is not shown',0,'There is room in the second column.']],s:['A is two rows high.','So the first cell of row 2 moves to column 2.'],v:["(()=>{const t=[...document.querySelectorAll('td')].map(x=>x.getBoundingClientRect());return t[2].left===t[1].left&&t[2].top>t[1].top})()",true]},
]);
