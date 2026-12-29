const mem={
 cmd:'[[cp copies, mv moves or renames, rm removes with no bin. ~~ cp copy, mv move ya rename, rm seedha mitata hai.]]',
 path:'[[Starts with / means absolute. ~~ / se shuru yaani absolute.]]',
 perm:'[[r 4, w 2, x 1. umask takes bits away. ~~ r 4, w 2, x 1. umask bits hatata hai.]]',
 link:'[[Hard link: same inode. Soft link: a path. ~~ Hard link: wahi inode. Soft link: sirf path.]]'};
module.exports={mem,sheet:[['Commands and paths',[
 ['Look','[[inspect ~~ dekho]]','=pwd, ls -la, cat, less, head, tail, wc','cmd','basic'],
 ['Change','[[make and move ~~ banao, hatao]]','=mkdir -p, touch, cp -r, mv, rm -r','cmd','basic'],
 ['Paths','[[where ~~ kahan]]','=/ root, . here, .. parent, ~ home, cd - back','path','tree']]],
 ['Permissions and links',[
 ['chmod','[[set bits ~~ bits lagao]]','=chmod 750 f, chmod u+x f','perm','perms'],
 ['umask','[[defaults ~~ default]]','=file 666, directory 777, minus mask','perm','perms'],
 ['ln','[[links ~~ links]]','=ln a b (hard), ln -s a c (soft)','link','links']]]],
mistakes:['[[Thinking x on a directory means run. It means enter. ~~ Directory par x ka matlab run nahi, andar jaana hai.]]','[[Expecting a soft link to survive deleting its target. ~~ Target mitne ke baad soft link chalne ki umeed.]]','[[Using cd with a relative path from the wrong place. ~~ Galat jagah se relative path dena.]]']};
