const mem={xsw:'Their code on your page. Escape on output.',csw:'Your cookie, their request. Ask for a token.',up:'File names, redirects, frames, old libraries.'};
module.exports={mem,sheet:[['Web attacks',[['XSS','cure','\\text{escape, quotes, CSP}','xsw','xsw'],['CSRF','cure','\\text{token, SameSite, no GET}','csw','csw'],['Injection','cure','\\text{placeholders}','xsw','xsw'],['Uploads','name','\\texttt{secure\\_filename(f.filename)}','up','up']]]],
mistakes:['Using safe for foreign text.','Attributes without quotation marks.','Changing data by GET.','Relying on https for everything.'],
map:['Web attacks',[['l','XSS','xs',[['foreign scripts','xsw']]],['r','CSRF','cs',[['foreign requests','csw'],['other doors','up']]],['l','Practice','practice',[['a forum','p-forum']]]]]};
