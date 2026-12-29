sorter('d-perm',['Allowed','Denied'],[
 ['Bob is the owner of the file, which has owner permission rw-. Bob tries to read it.','',0,'Owner has read and write; reading is allowed.'],
 ['Bob is the owner of the file, which has owner permission r--. Bob tries to write to it.','',1,'Owner permission has no write bit here, so even the owner cannot write.'],
 ['Alice is in the file\u2019s group, which has group permission r--, and she is not the owner. Alice tries to read it.','',0,'The group bits apply to her, and read is allowed there.'],
 ['Carl is neither the owner nor in the group. The "other" permission is ---. Carl tries to read it.','',1,'Carl falls under "other", which has no permissions at all here.'],
 ['A program already has the file open for writing when the owner removes write permission from everyone.','',0,'Permissions are checked at open time; a file already open keeps working.']
]);
