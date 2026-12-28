module.exports=({group,num,mcq,multiq,mc,multi,nm,r})=>{const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\$/g,'&#36;').replace(/(\d)\.(?=\d)/g,'$1&#46;'),code=t=>`<code>${esc(t)}</code>`,pre=t=>`<pre><code>${esc(t)}</code></pre>`;
const T=(k,q,a,tol,h,w)=>nm(k,[[a]],x=>({q,a:x,tol,h,w:w||[[-9e9,'']],s:'Open the solution below to see each step.'}));
group('Understand');
mcq('Nothing is saved','traps','The form is sent, no error appears, and the list stays empty. What do you check first?',[['Whether db.session.commit() is called',1,'Right.'],['Whether the browser is new',0,'It sent the form.'],['Whether the heading is right',0,'It does not save anything.'],['Whether port 5000 is free',0,'The app answers.']],'What makes changes final?','Without commit the change is dropped at the end of the request.');
multiq('On the server','order','What must the server check, even if the form does it already?',[['Length of the name',1],['Range of the number',1],['Whether the visitor may do this',1],['Whether the mouse was used',0]],'Who can send a request?','Anyone, without your form.');
mcq('Same rule twice','order','The rule "due" is needed on the page and in the API. Where does it belong?',[['Into the model',1,'Right. One place.'],['Into both routes',0,'One of them will be forgotten at the next change.'],['Into the template',0,'The API has none.'],['Into the CSS',0,'No.']],'Who knows plants and waterings?','Then the tests need to check it only once.');

T('t1','How many columns do both tables have together?',6,.01,'Only db.Column makes a column.',[[7,'A relationship is no column.'],[8,'Relationship and back reference are no columns.']]);
T('t2','On which day of March is the fern due?',12,.01,'The latest watering counts.',[[7,'Take the latest watering, not the last one in the list.'],[10,'It has been watered.']]);
T('t3','Which id stands in the first link?',2,.01,'Sorted by name.',[[1,'fern was added first, but aloe comes first in the alphabet.']]);
T('t4','Which status code does a successful POST give?',302,.01,'Post, redirect, get.',[[200,'Then F5 would send the form again.'],[201,'Fine for an API, but a browser should be sent on.']]);
T('t5','How many rows has watering after three clicks on one day?',1,.01,'Only once per day.',[[3,'The second and third click change nothing.']]);
T('t6','Which code does the stranger get?',401,.01,'The server does not know who it is.',[[403,'That is for people it knows.'],[400,'The request is fine.']]);
T('t7','How many plants come back with thirsty=1?',2,.01,'Due today counts too.',[[1,'ivy was never watered, so it is due today.'],[3,'aloe has 12 days left.']]);
T('t8','How many tests does pytest report?',7,.01,'parametrize makes three.',[[5,'Each value of parametrize is a test.'],[8,'add is no test.']]);
T('t9','What day of March does the wrong version say?',7,.01,'It takes the last element.',[[12,'That is the right one.']]);
mc('trap','A field is sent, but request.form does not contain it. What is the most likely reason?',[['The input has no name',1,'Right.'],['The input has no id',0,'The id is not sent.'],['The label is missing',0,'Bad for people, but the field is sent.'],['The page has no CSS',0,'No.']],'What is the key of the pair?','No name, no key, nothing sent.');
};
