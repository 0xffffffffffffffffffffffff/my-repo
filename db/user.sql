-- CREATE TABLE `user` (
--     `uuid` varchar(256) ,
--     `id` int(11) NOT NULL ,
--     `username` varchar(256),
--     `useraccount` varchar(256),
--     `userpassword` varchar(256),
--     `departmentid` int(11),
--     `usertype` varchar(256),
--     `userstatus` varchar(256),
--     `userconfidentiality` varchar(256),
--     `publishlevel` int(11),
--     `userorder` int(11),
--     `userip` varchar(256),
--     `userspace` int(11),
--     `usertotalspace` int(11),
--     `loginfailures` int(11),
--     `uppasstime` varchar(256),
--     `createdat` datetime DEFAULT NULL,
--     `updatedat` datetime DEFAULT NULL,
--     `deletedat` datetime DEFAULT NULL,
--     `roles` varchar(256),
--     `salt` varchar(256),
--     PRIMARY KEY (`id`)
--   );

sqlite> PRAGMA table_info(user);
0|uuid|TEXT|0||0
1|username|TEXT|0||0
2|useraccount|TEXT|0||0
3|userpassword|TEXT|0||0
4|departmentid|INTEGER|0||0
5|usertype|TEXT|0||0
6|userstatus|TEXT|0||0
7|userconfidentiality|TEXT|0||0
8|publishlevel|INTEGER|0||0
9|userorder|INTEGER|0||0
10|userip|TEXT|0||0
11|userspace|INTEGER|0||0
12|usertotalspace|INTEGER|0||0
13|loginfailures|INTEGER|0||0
14|uppasstime|TEXT|0||0
15|dat|TEXT|0||0
16|roles|TEXT|0||0
17|salt|TEXT|0||0
18|cat|TEXT|0||0
19|uat|TEXT|0||0
20|createdAt|DATETIME|0||0
21|updatedAt|DATETIME|0||0
22|id|INTEGER|1||1


INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, usertype, userconfidentiality) VALUES ("u101", 101, "zhangsan", "zhangsan101","123456", 7, '领导',"非密");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality) VALUES ("u102", 102, "lisi", "zhangsan102","123456", 7,"一般");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality) VALUES ("u103", 103, "wangwu", "zhangsan103","123456", 7,"普通商密");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality) VALUES ("u104", 104, "zhaoliu", "zhangsan104","123456", 8,"核心商密");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality) VALUES ("u105", 105, "xunqi", "zhangsan105","123456", 6,"一般");
INSERT INTO user(uuid, id, username, useraccount, userpassword, departmentid, userconfidentiality, userip) VALUES ("u106", 106, "wangyu", "zhangsan106","123456", 5,"核心商密", "192.168.101.16");
INSERT INTO user(uuid, id, username, useraccount, userpassword) VALUES ("u107", 107, "sysadmin", "sysadmin","123456");
INSERT INTO user(uuid, id, username, useraccount, userpassword) VALUES ("u108", 108, "secadmin", "secadmin","123456");

-- ----------------------------
-- 
-- ----------------------------
