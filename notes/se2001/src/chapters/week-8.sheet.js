const mem={
 raid:'[[0 speed, 1 copy, 5 one parity, 6 two. ~~ 0 speed, 1 copy, 5 ek parity, 6 do.]]',
 git:'[[add stages, commit saves. ~~ add stage, commit save.]]',
 branch:'[[Merge from the branch that receives. ~~ Merge paane wali branch se karo.]]',
 collab:'[[pull = fetch + merge. ~~ pull = fetch + merge.]]'};
module.exports={mem,sheet:[['Storage',[
 ['RAID','[[disks ~~ disks]]','=usable: 0 n·s, 1 s, 5 (n−1)s, 6 (n−2)s, 10 n·s/2','raid','raid']]],
 ['Git',[
 ['Areas','[[save ~~ save]]','=status, add, commit, diff, restore','git','git'],
 ['Branch','[[parallel ~~ alag line]]','=switch -c, merge, rebase, stash','branch','branch'],
 ['Remote','[[share ~~ baanto]]','=clone, fetch, pull, push, pull request','collab','collab']]]],
mistakes:['[[Treating RAID as a backup. ~~ RAID ko backup samajhna.]]','[[Expecting commit to include unstaged edits. ~~ Unstaged badlaav commit mein aane ki umeed.]]','[[Rebasing commits that are already shared. ~~ Share ho chuke commits rebase karna.]]']};
