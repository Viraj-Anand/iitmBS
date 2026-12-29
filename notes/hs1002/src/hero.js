/* top of the page: the same request with different modals */
(()=>{const box=$('#net2');if(!box)return;let m='Could',w='open';const pic=el('p',{style:'font-size:1.6rem;text-align:center;margin:20px 0'}),s=say();
  const acts={open:'open the window',send:'send me the file',wait:'wait for a minute'};
  function draw(){pic.textContent=m==='none'?acts[w][0].toUpperCase()+acts[w].slice(1)+'.':`${m} you ${acts[w]}${m==='Would'?', please':''}?`;
    s.textContent=m==='none'?L('A bare command. Fine in an emergency, rough in an office.','Seedha hukm. Emergency mein theek, office mein rookha.'):m==='Can'?L('Friendly and direct. Good between friends.','Dostana aur seedha. Doston ke beech achha.'):m==='Could'?L('Softer than can. A safe choice with most people.','Can se naram. Zyadatar logon ke saath surakshit.'):L('Polite and careful. Good with a client or a senior.','Vinamra aur sambhla hua. Client ya senior ke saath achha.')}
  box.append(pic,el('div',{class:'dctl'},choice('modal',[['no modal','none'],['can','Can'],['could','Could'],['would','Would']],m,v=>{m=v;draw()}),choice('request',[['window','open'],['file','send'],['wait','wait']],w,v=>{w=v;draw()})),s);onLang(draw)})();
