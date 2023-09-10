CREATE TABLE `dept` (
    `id` int(11) NOT NULL ,
    `fatherid` int(11),
    `departlevel` int(11),
    `departname` varchar(256),
    `departdesc` varchar(256),
    `departorder` int(11),
    `orgid` varchar(256),
    `usersendfile` varchar(256),
    `userviewfile` varchar(256),
    `usersww` varchar(256),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    `department` varchar(256),
    PRIMARY KEY (`id`)
  );

INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (1, 0, 1, "公司A", 1);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (2, 1, 2, "数据中心", 2);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (3, 1, 2, "运维部", 3);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (4, 1, 2, "研发部", 4);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (5, 3, 3, "区块链运维", 5);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (6, 3, 3, "大数据运维", 6);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (7, 4, 3, "客户端研发", 7);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (8, 4, 3, "服务端研发", 8);

CREATE TABLE `file` (
    `id` int(11) NOT NULL ,
    `ipfshash` varchar(256),
    `userid` int(11),
    `filename` varchar(256),
    `size` varchar(256),
    `type` varchar(256),
    `uploaddate` varchar(256),
    `classification` varchar(256),
    `version` int(11),
    `sendrecords` varchar(256),
    `publishrecords` varchar(256),
    `filefrom` varchar(256),
    `elements` varchar(256),
    `count` int(11),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );

INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (2, "hash12341", 101, "张三101文件1", 89, "公开");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (3, "hash12342", 101, "张三101文件2", 763, "公开");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (4, "hash12343", 101, "张三101文件3", 1008, "核心商密");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (5, "hash12344", 101, "张三101文件4", 36, "普通商密");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (6, "hash12344", 101, "JavaScript.md", 36, "普通商密");
INSERT INTO file(id, ipfshash, userid, filename, size, classification) VALUES (75214654756, "hash12344", 101, "JavaScript.md", 36, "普通商密");

CREATE TABLE `pub` (
    `id` int(11) NOT NULL ,
    `fileid` int(11),
    `userid` int(11),
    `publishdate` varchar(256),
    `pubdeptid`int(11),
    `validtime` varchar(256),
    `enddate` varchar(256),
    `status` varchar(256),
    `detail` varchar(256),
    `approveresult` varchar(256),
    `comments` varchar(256),
    `approvehis` varchar(256),
    `approver` varchar(256),
    `subapprover` varchar(256),
    `fileapproval` varchar(256),
    `maxclass` varchar(256),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );

  INSERT INTO pub(id, fileid, userid, pubdeptid, status, maxclass) VALUES (1, "44332797448", 101, 1, "1", "公开");
  INSERT INTO pub(id, fileid, userid, pubdeptid, status, maxclass) VALUES (2, "35381830497", 101, 1, "1", "公开");
  INSERT INTO pub(id, fileid, userid, pubdeptid, status, maxclass) VALUES (3, "6", 101, 1, "1", "公开");

  INSERT INTO pub(id, fileid, userid, pubdeptid, publishdate, status, fileapproval) VALUES (4, 75214654756,101,1, "2022.1.23","1", "0");
  INSERT INTO pub(id, fileid, userid, pubdeptid, publishdate, status, fileapproval) VALUES (5, 74335766441,101,1, "2022.1.23","0", "1");
  INSERT INTO pub(id, fileid, userid, pubdeptid, publishdate, status, fileapproval) VALUES (6, 6247454930,101,1, "2022.1.23","1", "0");

CREATE TABLE `send` (
    `id` int(11) NOT NULL ,
    `fileid` int(11),
    `userid` int(11),
    `senddeptid` int(11),
    `senddate` varchar(256),
    `validtime` varchar(256),
    `enddate` int(11),
    `receiver` varchar(256),
    `status` varchar(256),
    `detail` varchar(256),
    `approvehis` varchar(256),
    `comments` varchar(256),
    `approver` varchar(256),
    `subapprover` varchar(256),
    `fileapproval` varchar(256),
    `maxclass` varchar(256),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );
  INSERT INTO send(id, fileid, userid, senddeptid, senddate, receiver, detail) VALUES (1, 10,101,2, "2021.12.28","zhangsan102","noting to say");

  INSERT INTO send(id, fileid, userid, senddeptid, senddate, receiver, status, fileapproval) VALUES (2, 44332797448,102,2, "2022.1.22","zhangsan101","1", "1");

  INSERT INTO send(id, fileid, userid, senddeptid, senddate, receiver, detail, status) VALUES (3, 10,101,2, "2021.12.28","zhangsan102","noting to say", "1");

  

CREATE TABLE `syslog` (
    `id` int(11) NOT NULL ,
    `useraccount` varchar(256),
    `username` varchar(256),
    `loginip` varchar(256),
    `actiondate` varchar(256),
    `action` varchar(256),
    `description` varchar(256),
    `result` varchar(256),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );


CREATE TABLE `syslog` (
    `id` int(11) NOT NULL ,
    `useraccount` varchar(256),
    `username` varchar(256),
    `loginip` varchar(256),
    `actiondate` varchar(256),
    `action` varchar(256),
    `description` varchar(256),
    `result` varchar(256),
    `createdat` datetime DEFAULT NULL,
    `updatedat` datetime DEFAULT NULL,
    `deletedat` datetime DEFAULT NULL,
    PRIMARY KEY (`id`)
  );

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

-- sqlite> PRAGMA table_info(user);
-- 0|uuid|TEXT|0||0
-- 1|username|TEXT|0||0
-- 2|useraccount|TEXT|0||0
-- 3|userpassword|TEXT|0||0
-- 4|departmentid|INTEGER|0||0
-- 5|usertype|TEXT|0||0
-- 6|userstatus|TEXT|0||0
-- 7|userconfidentiality|TEXT|0||0
-- 8|publishlevel|INTEGER|0||0
-- 9|userorder|INTEGER|0||0
-- 10|userip|TEXT|0||0
-- 11|userspace|INTEGER|0||0
-- 12|usertotalspace|INTEGER|0||0
-- 13|loginfailures|INTEGER|0||0
-- 14|uppasstime|TEXT|0||0
-- 15|dat|TEXT|0||0
-- 16|roles|TEXT|0||0
-- 17|salt|TEXT|0||0
-- 18|cat|TEXT|0||0
-- 19|uat|TEXT|0||0
-- 20|createdAt|DATETIME|0||0
-- 21|updatedAt|DATETIME|0||0
-- 22|id|INTEGER|1||1


INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, usertype, userconfidentiality) VALUES ("u101", 101, "zhangsan", "zhangsan101","123456", 7, '领导',"非密");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality) VALUES ("u102", 102, "lisi", "zhangsan102","123456", 7,"一般");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality) VALUES ("u103", 103, "wangwu", "zhangsan103","123456", 7,"普通商密");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality) VALUES ("u104", 104, "zhaoliu", "zhangsan104","123456", 8,"核心商密");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality) VALUES ("u105", 105, "xunqi", "zhangsan105","123456", 6,"一般");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality, userip) VALUES ("u106", 106, "wangyu", "zhangsan106","123456", 5,"核心商密", "192.168.101.16");
INSERT INTO user(uuid, id, username, useraccount, userpassword) VALUES ("u107", 107, "sysadmin", "sysadmin","123456");
INSERT INTO user(uuid, id, username, useraccount, userpassword) VALUES ("u108", 108, "secadmin", "secadmin","123456");

