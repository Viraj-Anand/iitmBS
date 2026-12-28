play('d-ce',[{n:'Stars',c:`<tea-rating value="4"></tea-rating>
<tea-rating value="2"></tea-rating>
<script>
class TeaRating extends HTMLElement {
  connectedCallback() {
    const n = Number(this.getAttribute('value'));
    this.textContent = '★'.repeat(n) + '☆'.repeat(5 - n);
    this.style.display = 'block';
    this.addEventListener('click', () => console.log('rated ' + n));
  }
}
customElements.define('tea-rating', TeaRating);
<\/script>`,t:'Rename the tag to tearating, without a hyphen. What does the console say?'},{n:'Render from data',c:`<p>Cart: <b id="n"></b></p>
<ul id="l"></ul>
<button id="b">Add tea</button>
<script>
const cart = ['cup'];
function render() {
  document.querySelector('#n').textContent = cart.length;
  document.querySelector('#l').replaceChildren(...cart.map(x => {
    const li = document.createElement('li');
    li.textContent = x;
    return li;
  }));
}
document.querySelector('#b').addEventListener('click', () => { cart.push('tea'); render(); });
render();
<\/script>`,t:'Data first, then draw everything from them. Add a sum of prices in one place only.'}]);
look('d-l4',[
{n:'Not defined',c:`<p>One <my-box>two</my-box> three</p>`,q:'The tag is not defined anywhere. What is shown?',o:[['One two three',1,'Unknown tags are no error, their content is shown.'],['One three',0,'The content is not dropped.'],['An error message',0,'HTML forgives.'],['One <my-box>two</my-box> three',0,'Tags are never shown as text.']],s:['The browser makes an element of the name my-box.','It behaves like a span.'],v:["document.body.innerText.trim()",'One two three']},
{n:'Upgrade',c:`<x-up>tea</x-up> <x-up>cup</x-up>
<script>
  class Up extends HTMLElement {
    connectedCallback() { this.textContent = this.textContent.toUpperCase(); }
  }
  customElements.define('x-up', Up);
<\/script>`,q:'What is shown?',o:[['TEA CUP',1,'Elements that are already there are upgraded by define.'],['tea cup',0,'define also works for existing elements.'],['TEA cup',0,'Each element gets its own call.'],['nothing',0,'The text is kept and changed.']],s:['Two elements of the same class.','For each one connectedCallback is called.'],v:["document.body.innerText.trim()",'TEA CUP']},
]);
