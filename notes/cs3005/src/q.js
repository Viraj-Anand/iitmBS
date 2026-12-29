// shared by the quiz files: C code inside a question
const C=s=>'</p><pre class="c"><code>'+s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/^\n|\n$/g,'')+'</code></pre><p>';
module.exports={C};
