(()=>{let u='/users/42';const o=el('p',{class:'lab'}),m=say();
  const draw=()=>{const r=u==='/'?['Home','{}']:u==='/users'?['Users','{}']:/^\/users\/[^/]+$/.test(u)?['User','{ id: "'+u.split('/')[2]+'" }']:['NotFound (*)','{}'];o.textContent=r[0];m.textContent='useParams() = '+r[1]};
  body('d-match').append(row(choice('url',['/','/users','/users/42','/shop'].map(x=>[x,x]),u,v=>{u=v;draw()})),o,m);onLang(draw)})();
