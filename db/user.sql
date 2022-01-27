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
    `createdAt` datetime DEFAULT NULL,
    `updatedAt` datetime DEFAULT NULL,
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

-- ----------------------------
-- 
-- ----------------------------
