CREATE TABLE `user` (
    `uuid` varchar(256) ,
    `id` int(11) NOT NULL ,
    `username` varchar(256),
    `useraccount` varchar(256),
    `userpassword` varchar(256),
    `departmentid` int(11),
    `usertype` varchar(256),
    `userstatus` varchar(256),
    `userconfidentiality` varchar(256),
    `publishlevel` int(11),
    `userorder` int(11),
    `userip` varchar(256),
    `userspace` int(11),
    `usertotalspace` int(11),
    `loginfailures` int(11),
    `uppasstime` varchar(256),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    `roles` varchar(256),
    `salt` varchar(256),
    PRIMARY KEY (`id`)
  );

INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, usertype) VALUES ("u101", 101, "zhangsan", "zhangsan101","123456", 1, '领导');
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid) VALUES ("u102", 102, "lisi", "zhangsan102","123456", 2);
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid) VALUES ("u103", 103, "wangwu", "zhangsan103","123456", 1);
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid) VALUES ("u104", 104, "zhaoliu", "zhangsan104","123456", 1);
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid) VALUES ("u105", 105, "xunqi", "zhangsan105","123456", 1);
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid) VALUES ("u106", 106, "wangyu", "zhangsan106","123456", 1);
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid) VALUES ("u107", 107, "majuncheng", "zhangsan107","123456", 1);


SELECT `pub`.*, `files`.`filename` AS `files.filename`, `depts`.`departname` AS `depts.departname` FROM 


(
  SELECT `pub`.`id`, `pub`.`fileid`, `pub`.`userid`, `pub`.`publishdate`, `pub`.`pubdeptid`, `pub`.`validtime`, `pub`.`enddate`, `pub`.`status`, `pub`.`detail`, `pub`.`approveresult`, `pub`.`comments`, `pub`.`approvehis`, `pub`.`approver`, `pub`.`subapprover`, `pub`.`fileapproval`, `pub`.`maxclass`, `pub`.`deletedat`, `pub`.`createdAt`, `pub`.`updatedAt` FROM `pub` AS `pub` WHERE 
  (
   SELECT `id` FROM `file` AS `files` WHERE 
   (
     `files`.`filename` = 'JavaScript.md' AND `files`.`id` = `pub`.`fileid`
     ) LIMIT 1 
   ) 
   IS NOT NULL AND 
   ( 
     SELECT `id` FROM `dept` AS `depts` WHERE 
   (
     `depts`.`id` = `pub`.`pubdeptid`
     )
    LIMIT 1 
   ) 
   IS NOT NULL LIMIT 0, '10'
   )

 AS `pub` INNER JOIN `file` AS `files` ON `pub`.`fileid` = `files`.`id` AND `files`.`filename` = 'javaScript.md' INNER JOIN `dept` AS `depts` ON `pub`.`pubdeptid` = `depts`.`id`;


 SELECT `pub`.`id`, `pub`.`fileid`, `pub`.`pubdeptid`, `files`.`filename` AS `files.filename` 
 FROM `pub` AS `pub` 
 INNER JOIN `file` AS `files` ON `pub`.`fileid` = `files`.`id` AND `files`.`filename` = 'JavaScript.md' LIMIT 0, '10';