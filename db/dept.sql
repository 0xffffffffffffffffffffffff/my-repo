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
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (5, 3, 2, "区块链运维", 5);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (6, 3, 2, "大数据运维", 6);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (7, 4, 2, "客户端研发", 7);
INSERT INTO dept(id, fatherid, departlevel, departname, departorder) VALUES (8, 4, 2, "服务端研发", 8);