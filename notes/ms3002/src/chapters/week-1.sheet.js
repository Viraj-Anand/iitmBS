const mem={sec:'[[SEC grid: find the chief wage earner first, then row (job) and column (study). ~~ SEC grid: pehle chief wage earner, phir row (job) aur column (padhai).]]',
sampling:'[[House to house: multistage cluster. Customer list: systematic. Small and deep: convenience. ~~ Ghar ghar: multistage cluster. Customer list: systematic. Chhota aur gehra: convenience.]]',
size:'[[Cells: 30 each. Percent at 10% error: 96. ~~ Cells: har ek mein 30. 10% error par percent: 96.]]',
sources:'[[Shops: retail audit. Buyers: consumer panel. Viewers: TV panel. Ads bought: ad track. ~~ Dukaan: retail audit. Khareedar: consumer panel. Dekhne wale: TV panel. Khareede ads: ad track.]]'};
module.exports={mem,sheet:[['Sampling',[
['Sample size, cells','[[subgroups ~~ subgroups]]','n=30\\times\\text{cells}','size','size'],
['Sample size, percent','[[share metric ~~ share metric]]','n=\\dfrac{z^2p(1-p)}{E^2}','[[p = 0.5 if unknown. ~~ p pata na ho to 0.5.]]','size'],
['Sample size, mean','[[score metric ~~ score metric]]','n=\\left(\\dfrac{zs}{E}\\right)^2','[[s is about range over 6. ~~ s lagbhag range bata 6.]]','size'],
['Methods','[[which to use ~~ kaunsa]]','=[[cluster, systematic, stratified, quota, convenience ~~ cluster, systematic, stratified, quota, convenience]]','sampling','sampling']]],
['People and data',[['CWE and SEC','[[classifying homes ~~ gharon ki class]]','=[[occupation and education of the CWE ~~ CWE ka occupation aur padhai]]','sec','sec'],['Syndicated sources','[[need to source ~~ zarurat se source]]','=[[audit, panel, ratings, ad track, IRS ~~ audit, panel, ratings, ad track, IRS]]','sources','sources']]]],
mistakes:['[[Making a relative who lives elsewhere the chief wage earner. ~~ Bahar rehne wale rishtedar ko chief wage earner banana.]]','[[Using a retail audit to profile buyers. ~~ Retail audit se buyers ki profile nikalna.]]','[[Adding the number of groups instead of multiplying them to count cells. ~~ Cells ginte waqt groups ko guna karne ke bajay jodna.]]']};
