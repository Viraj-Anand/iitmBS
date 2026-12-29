const mem={
 make:'[[Rebuild when a prerequisite is newer. ~~ Prerequisite naya ho to dobara banao.]]',
 tar:'[[c create, t list, x extract, f file. ~~ c banao, t list, x nikalo, f file.]]',
 net:'[[IP finds the machine, port the service. ~~ IP se machine, port se service.]]',
 ssh:'[[Share the public key, guard the private one. ~~ Public key do, private sambhalo.]]',
 diag:'[[df: the disk. du: a folder. ~~ df: disk. du: folder.]]',
 log:'[[filter, field, sort, uniq -c, sort -rn. ~~ chhano, field, sort, uniq -c, sort -rn.]]'};
module.exports={mem,sheet:[['Build and pack',[
 ['make','[[build ~~ banao]]','=target: deps, TAB command, &#36;@ &#36;&lt; &#36;^','make','make'],
 ['tar','[[archive ~~ archive]]','=-czf, -tzf, -xzf, -C, -j, -J','tar','compress']]],
 ['Network and health',[
 ['Ports','[[services ~~ services]]','=22 SSH, 53 DNS, 80 HTTP, 443 HTTPS','net','network'],
 ['ssh','[[remote ~~ remote]]','=ssh u@h, scp, ssh-keygen','ssh','ssh'],
 ['Health','[[check ~~ jaancho]]','=top, free -h, df -h, du -sh, lscpu','diag','diag'],
 ['Logs','[[analyse ~~ jaancho]]','=tail -f, dmesg, journalctl, /var/log','log','logs']]]],
mistakes:['[[Spaces instead of a TAB in a Makefile. ~~ Makefile mein TAB ki jagah space.]]','[[Putting the archive name anywhere except right after f. ~~ Archive naam f ke turant baad na dena.]]','[[Sending the private key to a server. ~~ Private key server ko bhejna.]]']};
